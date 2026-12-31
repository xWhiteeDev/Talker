import bcrypt from "bcryptjs";
import type {AccountInsertDTO, AccountRow, AccountUpdateDTO, IAccountRepository, IAccountService} from "./types.js";
import {ErrorHandler} from "../../handlers/errorHandler.js";
import type {TExecutor} from "../../database/helper/transactionRunner.js";
import {ACCOUNT_CONFIG} from "../../configurations/account.config.js";
import {isNumberCorrect, isStringValid} from "../../helpers/char.js";
import {PERSONAL_CONFIG} from "../../configurations/personal.config.js";


export class AccountService implements IAccountService {
    constructor(private accountRepository: IAccountRepository) {
    }
    async insertUser(data: AccountInsertDTO, executor: TExecutor): Promise<number | null> {
        const existingAccount = await this.accountRepository.isExist(data.email);
        if (existingAccount) {
            return null;
        }
        const payload = {...data};
        try {
            payload.password = await bcrypt.hash(data.password, 12);
        } catch (error) {
            throw error;
        }
        return await this.accountRepository.insert(payload, executor);
    }
    async updateUser(data: AccountUpdateDTO, executor: TExecutor): Promise<boolean> {
        const existingUser = await this.accountRepository.isExist(data.email);
        if (!existingUser) {
            throw new ErrorHandler("User not exist", 400);
        }
        const payload = {...data};
        if (data.password) {
            try {
                payload.password = await bcrypt.hash(data.password, 12);
            } catch (error) {
                throw error;
            }
        }
        return await this.accountRepository.update(payload, executor);

    }
    async findUserWithCredentials(email: string): Promise<AccountRow | null> {
        const isEmailValid = isStringValid(email,ACCOUNT_CONFIG.EMAIL.MIN,ACCOUNT_CONFIG.EMAIL.MAX,ACCOUNT_CONFIG.EMAIL.REGEX)
        if (!isEmailValid) return null
        return await this.accountRepository.findWithCredentials(email);
    }
    async findUserById(id: number): Promise<AccountRow | null> {
        const isNumValid = isNumberCorrect(id)
        if (!isNumValid) return null
        return await this.accountRepository.findById(id);
    }
    async isUserExist(email: string): Promise<boolean> {
        const isEmailValid = isStringValid(email,ACCOUNT_CONFIG.EMAIL.MIN,ACCOUNT_CONFIG.EMAIL.MAX,ACCOUNT_CONFIG.EMAIL.REGEX)
        if (!isEmailValid) return false
        return await this.accountRepository.isExist(email);
    }
    async isVerified(email: string): Promise<boolean> {
        const isEmailValid = isStringValid(email,ACCOUNT_CONFIG.EMAIL.MIN,ACCOUNT_CONFIG.EMAIL.MAX,ACCOUNT_CONFIG.EMAIL.REGEX)
        if (!isEmailValid) return false
        return await this.accountRepository.isVerified(email);
    }
    async deleteUser(email: string, executor: TExecutor): Promise<boolean> {
        const isEmailValid = isStringValid(email,ACCOUNT_CONFIG.EMAIL.MIN,ACCOUNT_CONFIG.EMAIL.MAX,ACCOUNT_CONFIG.EMAIL.REGEX)
        if (!isEmailValid) return false
        const existingUser = await this.accountRepository.isExist(email);
        if (!existingUser) return false;
        return await this.accountRepository.delete(email, executor);
    }
    async markWelcomeSeen(email: string, state: boolean, executor: TExecutor): Promise<boolean> {
        const isEmailValid = isStringValid(email,ACCOUNT_CONFIG.EMAIL.MIN,ACCOUNT_CONFIG.EMAIL.MAX,ACCOUNT_CONFIG.EMAIL.REGEX)
        if (!isEmailValid) return false
        const existingUser = await this.accountRepository.isExist(email);
        if (!existingUser) return false;
        return await this.accountRepository.update({email: email, welcome_seen: state}, executor);
    }
    async isUsernameTaken(username: string): Promise<boolean> {
        const isEmailValid = isStringValid(username,PERSONAL_CONFIG.USERNAME.MIN,PERSONAL_CONFIG.USERNAME.MAX,PERSONAL_CONFIG.USERNAME.REGEX)
        if (!isEmailValid) return false
        return await this.accountRepository.isUsernameTaken(username);
    }
}