import type {RowDataPacket} from "mysql2";
import type {Response, Request, NextFunction} from "express";
import type {Personal, TGender} from "../Personal/types.js";
import type {TExecutor} from "../../database/helper/transactionRunner.ts";
export type TCodeType = 'verification' | 'forgotten_password';
export interface Code {
    email: string;
    type: TCodeType;
    code: string;
    expires_at: number;
    attempts: number;
}
export interface ICodeRepository {
    get(email: string, type: TCodeType): Promise<Code | undefined>;
    getAllFor(email: string): Promise<Code[] | undefined>;
    insert(document: CodeInsertDTO, executor?: TExecutor): Promise<boolean>;
    update(email: string, type: TCodeType, updateDocument: CodeUpdateDTO, executor?: TExecutor): Promise<boolean>;
    isAnyExist(email: string, type: TCodeType): Promise<boolean>;
    reserveAttempt(email: string, type: TCodeType, executor?: TExecutor): Promise<boolean>;
    deleteWhenExhausted(email: string, type: TCodeType, executor?: TExecutor): Promise<boolean>;
    delete(email: string, type: TCodeType, executor?: TExecutor): Promise<boolean>;

}
export interface ICodeService {
    getCodeRow(email: string, type: TCodeType): Promise<Code | undefined>;
    getAllCodesFor(email: string): Promise<Code[] | undefined>;
    insertCode(document: CodeInsertDTO, executor?: TExecutor): Promise<boolean>;
    updateCode(email: string, type: TCodeType, updateDocument: CodeUpdateDTO, executor?: TExecutor): Promise<boolean>;
    deleteCode(email: string, type: TCodeType, executor?: TExecutor): Promise<boolean>;
    isCodeValid(email: string, type: TCodeType, code: string): Promise<boolean>;
    resendCode(email: string, type: TCodeType): Promise<boolean>;
    confirmCode(email: string, type: TCodeType, code: string): Promise<boolean>;
}
export interface ICodeController {
    resendVerificationCode(req: Request, res: Response, next: NextFunction): Promise<boolean>;
    confirmCode(req: Request, res: Response, next: NextFunction): Promise<boolean>;
}
export interface ServerResendData {
    email: string;
}
export interface ServerConfirmationCodeData {
    email: string;
    code: string;
}

export interface CodeRow extends Code, RowDataPacket {

}
export interface CodeInsertDTO extends Exclude<Code, 'attempts'> {
}
export interface CodeUpdateDTO extends Partial<Pick<Code, 'code' | 'expires_at' | 'attempts'>> { }
