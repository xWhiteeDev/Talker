import type {NextFunction, Request, Response} from 'express';
import {configDotenv} from 'dotenv';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {IAuthController, IAuthService, Login, ServerAccountRegisterData, SessionPayload} from './types.js';
import type {CurrentUser} from '../Account/types.js';
import {ACCESS_TOKEN, REFRESH_TOKEN} from './cfg/cookie.js';

configDotenv();
export class AuthController implements IAuthController {
  constructor(private authService: IAuthService) {
  }
  async createUser(req: Request, res: Response, next: NextFunction): Promise<boolean> {
    try {
      const registerPackage: ServerAccountRegisterData = req.body;
      await this.authService.signUp(registerPackage);
      res.status(200).json({success: true, message: 'Account created!'});
      return true;
    } catch (error) {
      console.log(error)

      next(error);
      return false;
    }
  }
  async signIn(req: Request, res: Response, next: NextFunction): Promise<boolean> {
    try {
      const data: Login = req.body;
      const signResult = await this.authService.signIn({
        email: data.email,
        password: data.password,
      });
      if (!signResult) {
        throw new ErrorHandler('Failed to sign in', 400, false);
      }
      res.cookie('accessToken', signResult.accessToken, ACCESS_TOKEN);
      res.cookie('refreshToken', signResult.refreshToken, REFRESH_TOKEN);
      res.status(200).json({success: true, data: {localId:signResult.personal.user_id,username:signResult.account.username,verified: signResult.account.status, welcome_seen: signResult.account.welcome_seen, first_name: signResult.account.first_name, last_name: signResult.account.last_name,avatar:signResult.personal.avatar}, message: 'Logged in!'});
      return true;
    } catch (error) {
      console.log(error)
      next(error);
      return false;
    }
  }
  createNewToken(req: Request, res: Response, _next: NextFunction) {
    if (!req.currentUser) {
      throw new ErrorHandler('Unauthorized', 401, true);
    }
    const payload: CurrentUser = req.currentUser;
    const signedToken = this.authService.signNewToken(payload.id, 'access');
    res.cookie('accessToken', signedToken, ACCESS_TOKEN);
    res.status(200).json({success: true, data: payload.id});
    return true;
  }
  async isAuthorized(req: Request, res: Response, next: NextFunction): Promise<boolean> {

    try {
      if (!req.currentUser) {
        throw new ErrorHandler('Unauthorized', 401, true);
      }
      const user: SessionPayload | null = await this.authService.isAuthorized(req.currentUser.id);
      if (user == null) {
        throw new ErrorHandler('User is not authorized', 401);
      }
      req.currentUser = user;

      res.status(200).json({success: true, data: user});
      return true;
    } catch (error) {
      next(error);
      return false;
    }
  }
}
