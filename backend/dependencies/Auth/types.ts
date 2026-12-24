import type {NextFunction, Response, Request} from 'express';
import type {TAccountStatus, TGender} from '../../types/unions.js';
import type {Personal} from '../Personal/types.js';

export interface Login {
  email: string;
  password: string;
}
interface Account {
  email: string;
  id: number;
  status: TAccountStatus;
  welcome_seen: boolean;
}

export interface SessionPayload {
  first_name: string;
  last_name: string;
  username: string;
  id: number;
  avatar:string
}

export interface ServerPersonalData {
  first_name: string;
  last_name: string;
  living_place: string | null;
  gender: TGender;
  birth_date: string;
  avatar:string
}

export interface ServerAccountData {
  email: string;
  username: string;
  password: string;
  repassword: string;
}

export interface ServerAccountRegisterData {
  personal: ServerPersonalData;
  account: ServerAccountData;
}

export interface UserAuthorizationPassport {
  personal: ServerPersonalData;
  account: Account;
}

export interface SignInPayload {
  personal: Pick<Personal, 'id' | 'user_id' | 'first_name' | 'last_name' | 'birth_date' | 'gender' | 'avatar'>;
  account: Pick<Account & Personal  & ServerAccountData, 'status' | 'first_name' | 'last_name' | 'welcome_seen' | 'username'>;
  refreshToken: string;
  accessToken: string;
}


export interface IAuthService {
  signUp(document: ServerAccountRegisterData): Promise<boolean | null>;

  signIn(document: Login): Promise<SignInPayload | null>;
  signNewToken(userId: number, tokenType: 'access' | 'refresh'): string;
  isAuthorized(id: number): Promise<SessionPayload | null>;
}
export interface IAuthController {
  createUser(req: Request, res: Response, next: NextFunction): Promise<boolean>;
  signIn(req: Request, res: Response, next: NextFunction): Promise<boolean>;
  isAuthorized(req: Request, res: Response, next: NextFunction): Promise<boolean>;
}


