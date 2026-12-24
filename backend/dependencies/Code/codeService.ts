import bcrypt from "bcryptjs";
import type {Code, CodeInsertDTO, CodeUpdateDTO, ICodeRepository, ICodeService, TCodeType} from "./types.js";
import {config} from "dotenv";
import type {IResend} from "../../services/Resend/type.js";
import {generateRandomCode, isStringValid} from "../../helpers/char.js";
import {ACCOUNT_CONFIG} from "../../configurations/account.config.js";
import {confirmationEmail} from "../../services/Resend/templates/email.template.js";
import type {IAccountService} from "../Account/types.js";
import type {TExecutor} from "../../database/helper/transactionRunner.js";
import {ErrorHandler} from "../../handlers/errorHandler.js";

config();
export class CodeService implements ICodeService {
    constructor(private codeRepository: ICodeRepository, private accountService: IAccountService, private Emailer: IResend) {

    }

    async getCodeRow(email: string, type: TCodeType): Promise<Code | undefined> {
        const isEmailValid = isStringValid(email, ACCOUNT_CONFIG.EMAIL.MIN,ACCOUNT_CONFIG.EMAIL.MAX, ACCOUNT_CONFIG.EMAIL.REGEX)
        if (!isEmailValid) return
        return await this.codeRepository.get(email, type);
    }
    async getAllCodesFor(email: string): Promise<Code[] | undefined> {
        const isEmailValid = isStringValid(email, ACCOUNT_CONFIG.EMAIL.MIN,ACCOUNT_CONFIG.EMAIL.MAX, ACCOUNT_CONFIG.EMAIL.REGEX)
        if (!isEmailValid) return
        return await this.codeRepository.getAllFor(email);
    }
    async insertCode(document: CodeInsertDTO, executor?: TExecutor): Promise<boolean> {

        const existingCode: boolean = await this.codeRepository.isAnyExist(document.email, document.type);
        if (existingCode) {
            await this.updateCode(document.email, document.type, {
                code: document.code, attempts: 0, expires_at: document.expires_at,
            }, executor);
            return true;
        }
        try {
            const hashedCode = await bcrypt.hash(document.code, 12);
            if (hashedCode === undefined) new ErrorHandler('Failed to create code', 500)
            return await this.codeRepository.insert({...document, code: hashedCode}, executor);

        } catch (e) {
            console.error(e);
            throw e
        }
    }
    async isCodeValid(email: string, type: TCodeType, code: string): Promise<boolean> {
        const isEmailValid = isStringValid(email, ACCOUNT_CONFIG.EMAIL.MIN,ACCOUNT_CONFIG.EMAIL.MAX, ACCOUNT_CONFIG.EMAIL.REGEX)
        if (!isEmailValid) return  false
        const existingRow = await this.codeRepository.get(email, type);
        if (!existingRow) return false;
        if (Date.now() >= existingRow.expires_at) {
            await this.codeRepository.deleteWhenExhausted(email, type);
            return false;
        }
        const hasFreeAttempts: boolean = await this.codeRepository.reserveAttempt(email, type);
        if (!hasFreeAttempts) {
            await this.codeRepository.deleteWhenExhausted(email, type);
            return false;
        }
        const isCodeCorrect = await bcrypt.compare(code, existingRow.code);
        if (!isCodeCorrect) {
            await this.codeRepository.deleteWhenExhausted(email, type);
            return false
        }
        return await this.codeRepository.delete(email, type);
    }
    async updateCode(email: string, type: TCodeType, updateDocument: CodeUpdateDTO, executor?: TExecutor): Promise<boolean> {
        const isEmailValid = isStringValid(email, ACCOUNT_CONFIG.EMAIL.MIN,ACCOUNT_CONFIG.EMAIL.MAX, ACCOUNT_CONFIG.EMAIL.REGEX)
        if (!isEmailValid) return  false
        const existingCode: boolean = await this.codeRepository.isAnyExist(email, type);
        if (!existingCode || !updateDocument.code) {
            return false;
        }
        const hashedCode = await bcrypt.hash(updateDocument.code, 12);
        return await this.codeRepository.update(email, type, {...updateDocument, code: hashedCode}, executor);
    }

    async deleteCode(email: string, type: TCodeType, executor?: TExecutor): Promise<boolean> {
        const isEmailValid = isStringValid(email, ACCOUNT_CONFIG.EMAIL.MIN,ACCOUNT_CONFIG.EMAIL.MAX, ACCOUNT_CONFIG.EMAIL.REGEX)
        if (!isEmailValid) return  false
        const existingCode: boolean = await this.codeRepository.isAnyExist(email, type);
        if (!existingCode) {
            return false;
        }
        return await this.codeRepository.delete(email, type, executor);
    }
    async resendCode(email: string, type: TCodeType): Promise<boolean> {
        const accountExists = await this.accountService.isUserExist(email);
        if (!accountExists) return false;
        const alreadyVerified = await this.accountService.isVerified(email);
        if (alreadyVerified) return false;
        const isCodeExist = await this.getCodeRow(email, type);
        if (isCodeExist) {
            await this.deleteCode(email, type);
        }

        const generatedCode: string = generateRandomCode(ACCOUNT_CONFIG.CODE.MAX);
        await this.insertCode({email: email, type: 'verification', code: generatedCode, expires_at: Date.now() + 5 * 60_000, attempts: 0});
        const confirmEmail = confirmationEmail(generatedCode, 5);
        return await this.Emailer.send(confirmEmail.subject, confirmEmail.html, confirmEmail.text, email);
    }
    async confirmCode(email: string, type: TCodeType, code: string): Promise<boolean> {
        const isEmailValid = isStringValid(email, ACCOUNT_CONFIG.EMAIL.MIN,ACCOUNT_CONFIG.EMAIL.MAX, ACCOUNT_CONFIG.EMAIL.REGEX)
        if (!isEmailValid) return  false
        const codeValid = await this.isCodeValid(email, type, code);
        if (!codeValid) return false;
        await this.accountService.updateUser({email: email, status: 'verified'});
        return true;
    }

}