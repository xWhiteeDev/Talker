import type {NextFunction, Request, Response} from 'express';
import jwt from 'jsonwebtoken';
import {configDotenv} from 'dotenv';
import {ErrorHandler} from '../handlers/errorHandler.js';
import type {DecodedPayload} from './types.js';
import {ReqValid} from '../services/Validation.js';
import type {ObjectRequirements} from '../services/types.js';

configDotenv();



export function isDataValid(requirements: ObjectRequirements) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      const data = req.body;
      if (!data) {
        throw new ErrorHandler('No data provided',400);
      }
      const isValid = ReqValid.validateObject(data, requirements);
      if (!isValid) {
        throw new ErrorHandler('Provided data is not valid!', 400, true);
      }
      next();
      return true;
    } catch (error) {
      next(error);
      return false;
    }
  };
}


export function isQueryDataValid(requirements: ObjectRequirements) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      const data = req.query;
      if (!data) {
        throw new ErrorHandler('No data provided',400);
      }
      const isValid = ReqValid.validateObject(data, requirements);
      if (!isValid) {
        throw new ErrorHandler('Provided data is not valid!', 400, true);
      }
      next();
      return true;
    } catch (error) {
      next(error);
      return false;
    }
  };
}

export function isRefreshTokenValid() {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const refreshToken: string | undefined = req.cookies['refreshToken'];
      if (!refreshToken) {
        throw new ErrorHandler('Unauthorized without refresh token', 401, true);
      }
      const decoded = jwt.verify(refreshToken, process.env['TALKER_SERVER_JWT_REFRESH_SECRET']!) as DecodedPayload;
      if (decoded['tokenType'] !== 'refresh') {
        throw new ErrorHandler('Unauthorized without refresh token', 401, true);
      }
      req.currentUser = {id: decoded.id};
      next();
      return true;
    } catch (error) {
      next(error);
      return false;
    }

  };
}

export function isAccessTokenActive() {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const accessToken: string = req.cookies['accessToken'];
      if (!accessToken) {
        throw new ErrorHandler('Unauthorized', 401, true);
      }

      const decoded = jwt.verify(accessToken, process.env['TALKER_SERVER_JWT_ACCESS_SECRET']!) as DecodedPayload;
      if (decoded['tokenType'] !== 'access') {
        throw new ErrorHandler('Wrong token', 400, true);
      }
      req.currentUser = {id: decoded.id};
      next();
      return true
    } catch (error) {
      next(error);
      return false;
    }

  };
}

export function verifyConfirmationRequest(config: ObjectRequirements) {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const accessToken: string = req.cookies['accessToken'];
      if (accessToken) {
        throw new ErrorHandler('Forbidden', 403);
      }
      const confirmationContent: Record<string, unknown> = req.body;
      const validationResult: boolean = ReqValid.validateObject(confirmationContent, config);
      if (!validationResult) {
        throw new ErrorHandler('Bad request', 400);
      }
      next();
      return true
    } catch (error) {
      next(error);
      return false
    }

  };
}

export function isParamsValid(requirements: ObjectRequirements) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      const data = req.params;
      if (!data) {
        throw new ErrorHandler('No data provided',400);
      }
      const isValid = ReqValid.validateObject(data, requirements);
      if (!isValid) {
        throw new ErrorHandler('Provided data is not valid!', 400, true);
      }
      next();
      return true;
    } catch (error) {
      next(error);
      return false;
    }
  };
}