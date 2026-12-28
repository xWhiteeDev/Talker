import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {configDotenv} from 'dotenv';
import type {IAccountService} from '../Account/types.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {IAuthService, Login, ServerAccountRegisterData, SessionPayload, SignInPayload} from './types.js';
import type {IPersonalService} from '../Personal/types.js';
import type {CodeInsertDTO, ICodeService} from '../Code/types.js';
import {generateRandomCode} from '../../helpers/char.js';
import {ACCOUNT_CONFIG} from '../../configurations/account.config.js';
import type {IResend} from '../../services/Resend/type.js';
import {accountExistsEmail, confirmationEmail} from '../../services/Resend/templates/email.template.js';
import {ACCESS_TOKEN, REFRESH_TOKEN} from './cfg/cookie.js';
import type {ITransactionRunner} from '../../database/helper/types.js';


configDotenv();

export class AuthService implements IAuthService {
  constructor(private accountService: IAccountService, private personalService: IPersonalService, private codeService: ICodeService, private Emailer: IResend, private transactionRunner: ITransactionRunner) {
  }
  async signIn(document: Login): Promise<SignInPayload | null> {
    const existingUser = await this.accountService.findUserWithCredentials(document.email);
    if (!existingUser) {
      throw new ErrorHandler('Failed to sign in', 400);
    }

    if (existingUser.status === 'unverified') {
      throw new ErrorHandler('You are unverified', 403);
    }
    const comparedPassword = await bcrypt.compare(document.password, existingUser.password);
    if (!comparedPassword) {
      throw new ErrorHandler('Failed to sign in', 400);
    }
    
    const existingPersonalRow = await this.personalService.getPersonal(existingUser.id);
    if (!existingPersonalRow) return null;
    const accessToken: string = jwt.sign(
      {id: existingUser.id, tokenType: 'access'},
      process.env['TALKER_SERVER_JWT_ACCESS_SECRET']!,
      {expiresIn: Math.floor(ACCESS_TOKEN.maxAge / 1000)},
    );
    const refreshToken: string = jwt.sign(
      {id: existingUser.id, tokenType: 'refresh'},
      process.env['TALKER_SERVER_JWT_REFRESH_SECRET']!,
      {expiresIn: Math.floor(REFRESH_TOKEN.maxAge / 1000)},
    );
    const userPayload: SignInPayload = {
      personal: {
        id: existingPersonalRow.id,
        user_id: existingPersonalRow.user_id,
        first_name: existingPersonalRow.first_name,
        last_name: existingPersonalRow.last_name,
        birth_date: existingPersonalRow.birth_date,
        gender: existingPersonalRow.gender,
        avatar:existingPersonalRow.avatar
      },
      account: {
        status: existingUser.status,
        first_name: existingPersonalRow.first_name,
        last_name: existingPersonalRow.last_name,
        username:existingUser.username,
        welcome_seen: existingUser.welcome_seen
      },
      refreshToken: refreshToken,
      accessToken: accessToken
    };
    return userPayload;
  }
  async signUp(document: ServerAccountRegisterData): Promise<boolean> {
    const existingEmail: boolean = await this.accountService.isUserExist(document.account.email);
    const existingUsername = await this.accountService.isUsernameTaken(document.account.username);
    if (existingUsername) {
      throw new ErrorHandler('Username taken', 400);
    }
    if (existingEmail) {
      await bcrypt.hash(document.account.password, 12);
      const notice = accountExistsEmail();
      await this.Emailer.send(notice.subject, notice.html, notice.text, document.account.email.trim().toLowerCase());
      return true;
    }
    await this.transactionRunner.run(async (connection) => {
      const insertId = await this.accountService.insertUser({email: document.account.email, password: document.account.password, username: document.account.username, status: 'unverified'}, connection);
      if (insertId == null) {
        throw new ErrorHandler('Failed to create an account!', 400);
      }

      const insertingPersonalities = await this.personalService.insertPersonal({
        user_id: insertId,
        first_name: document.personal.first_name,
        last_name: document.personal.last_name,
        birth_date: document.personal.birth_date,
        living_place: document.personal.living_place,
        gender: document.personal.gender
      }, connection);

      if (!insertingPersonalities) {
        throw new ErrorHandler('Failed to save personal data', 500, false);
      }
      const generatedCode = generateRandomCode(ACCOUNT_CONFIG.CODE.MAX);
      if (!generatedCode) {
        throw new ErrorHandler('Failed to create code!', 400);
      }
      const codeInsertPayload: CodeInsertDTO = {
        email: document.account.email,
        type: 'verification',
        code: generatedCode,
        expires_at: Date.now() + 5 * 60_000,
        attempts: 0
      };
      await this.codeService.insertCode(codeInsertPayload, connection);
      const confirmation = confirmationEmail(generatedCode, 5);
      await this.Emailer.send(confirmation.subject, confirmation.html, confirmation.text, document.account.email.trim().toLowerCase());
    });

    return true;
  }
  signNewToken(userId: number, tokenType: 'access' | 'refresh'): string {
    const secret = {
      access: {secret: process.env['TALKER_SERVER_JWT_ACCESS_SECRET']!, expiresIn: '5m' as const},
      refresh: {secret: process.env['TALKER_SERVER_JWT_REFRESH_SECRET']!, expiresIn: '7d' as const},
    };
    return jwt.sign({id: userId, tokenType}, secret[tokenType].secret, {expiresIn: secret[tokenType].expiresIn});
  }
  async isAuthorized(id: number): Promise<SessionPayload | null> {
    const existingUser = await this.accountService.findUserById(id);
    const personalData = await this.personalService.getPersonal(id);
    if (!existingUser || !personalData) return null;
    return {
      first_name: personalData.first_name,
      last_name: personalData.last_name,
      username: existingUser.username,
      id: existingUser.id,
      avatar:personalData.avatar,
    };
  }
}
