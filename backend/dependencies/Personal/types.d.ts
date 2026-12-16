import type {RowDataPacket} from "mysql2";
import type {Response, Request, NextFunction} from "express";
import type {TExecutor} from '../../database/helper/types.d.ts'
export type TGender = 'female' | 'male' | 'Prefer not to say';


export interface Personal {
    id: number;
    user_id: number;
    first_name: string;
    last_name: string;
    birth_date: string | null;
    living_place: string | null;
    gender: TGender;
    avatar: string | null
    profile_background:string | null
}
export interface PersonalRow extends Personal, RowDataPacket {}
export interface IPersonalRepository {
    getByUserId(userId: number): Promise<PersonalRow | null>;
    insert(document: IPersonalRowInsertDTO, executor?:TExecutor): Promise<boolean>;
    update(userId: number, updateDocument: IPersonalpdateDTO, executor?:TExecutor): Promise<boolean>;
    isAnyExist(userId: number): Promise<boolean>;
    delete(userId: number, executor?:TExecutor): Promise<boolean>;
}

export interface IPersonalService {
    getPersonal(userId: number): Promise<Personal | null>;
    insertPersonal(document: IPersonalRowInsertDTO, executor?:TExecutor): Promise<boolean>;
    updatePersonal(userId: number, updateDocument: IPersonalRowUpdateDTO, executor?:TExecutor): Promise<boolean>;
    deletePersonal(userId: number, executor?:TExecutor): Promise<boolean>;
}

export interface IPersonalController {
    getPersonal(req: Request, res: Response, next: NextFunction): Promise<void>;
    createPersonal(req: Request, res: Response, next: NextFunction): Promise<void>;
    updatePersonal(req: Request, res: Response, next: NextFunction): Promise<void>;
    deletePersonal(req: Request, res: Response, next: NextFunction): Promise<void>;
}


export interface PersonalInsertDTO
    extends Pick<PersonalRow, 'user_id' | 'first_name' | 'last_name'>,
    Partial<Pick<PersonalRow, 'birth_date' | 'living_place' | 'gender'>> {
}

export interface PersonalUpdateDTO
    extends Partial<Pick<PersonalRow, 'first_name' | 'last_name' | 'birth_date' | 'living_place' | 'gender'>> {
}