import express, {type Request} from 'express';
import {authController} from '../../loader/dependencyLoader.js';
import {isDataValid, isRefreshTokenValid, isAccessTokenActive} from '../../middleware/middleware.js';
import {ACCESS_TOKEN, REFRESH_TOKEN} from '../../dependencies/Auth/cfg/cookie.js';
import {signInEmailLimiter, signInIpLimiter, signUpEmailLimiter, signUpIpLimiter} from '../../limiter/rateLimiters.js';
import {loginConfig, registerConfig} from "../../middleware/middlewareConfigs/auth.config.js";

export const authRouter = express.Router();

authRouter.post('/signup', signUpIpLimiter, signUpEmailLimiter, isDataValid(registerConfig), async (req, res, next) => {
  await authController.createUser(req, res, next);
});

authRouter.post('/signin', signInIpLimiter, signInEmailLimiter, isDataValid(loginConfig), async (req, res, next) => {
  await authController.signIn(req, res, next);
});
authRouter.post('/logout', async (_req, res, _next) => {
  res.clearCookie('accessToken', ACCESS_TOKEN);
  res.clearCookie('refreshToken', REFRESH_TOKEN);

  res.status(200).json({success: true});
});
authRouter.post('/refresh', isRefreshTokenValid(), async (req, res, next) => {
  authController.createNewToken(req, res, next);
});
authRouter.get('/isAuth', isAccessTokenActive(), async (req: Request, res, next) => {
  await authController.isAuthorized(req, res, next);
});
