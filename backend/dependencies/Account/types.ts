import type {RowDataPacket} from 'mysql2/promise';
import type {TExecutor} from '../../database/helper/transactionRunner.js';



export interface IAccountRepository {
  findWithCredentials(email: string): Promise<AccountRow | null>;
  findById(id: number): Promise<AccountRow | null>;
  findByUsername(username: string): Promise<AccountRow | null>
  insert(data: AccountInsertDTO, executor: TExecutor): Promise<number>;
  isUsernameTaken(username: string): Promise<boolean>;
  update(data: AccountUpdateDTO, executor: TExecutor): Promise<boolean>;
  delete(email: string, executor: TExecutor): Promise<boolean>;
  isExist(email: string): Promise<boolean>;
  isVerified(email: string): Promise<boolean>;

}

export interface IAccountService {
  findUserWithCredentials(email: string): Promise<AccountRow | null>;
  findUserById(id: number): Promise<AccountRow | null>;
  insertUser(document: AccountInsertDTO, executor?: TExecutor): Promise<number | null>;
  isUsernameTaken(username: string): Promise<boolean>;
  updateUser(document: AccountUpdateDTO, executor?: TExecutor): Promise<boolean>;
  deleteUser(email: string, executor?: TExecutor): Promise<boolean>;
  isUserExist(email: string): Promise<boolean>;
  isVerified(email: string): Promise<boolean>;
  markWelcomeSeen(email: string, state: boolean, executor?: TExecutor): Promise<boolean>;
}
export interface AccountRow extends RowDataPacket {
  id: number;
  created_at: string;
  email: string;
  password: string;
  username: string;
  status: TVerification;
  welcome_seen: boolean;
  is_online:boolean

}

export interface AccountInsertDTO {
  email: string;
  password: string;
  username: string;
  status: TVerification;
}
export interface AccountUpdateDTO extends Partial<AccountInsertDTO> {
  welcome_seen?: boolean;
  email: string;
}

export interface CurrentUser {
  id: number;
}

type TVerification = 'unverified' | 'verified' | 'suspended';