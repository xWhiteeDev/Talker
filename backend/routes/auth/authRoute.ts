import express, {type Request} from 'express';
import {authController} from '../../loader/dependencyLoader.js';
import {isDataValid, isRefreshTokenValid, isAccessTokenActive} from '../../middleware/middleware.js';
import type {ObjectRequirements} from '../../services/types.js';
import {ACCOUNT_CONFIG} from '../../configurations/account.config.js';
import {PERSONAL_CONFIG} from '../../configurations/personal.config.js';
import {ACCESS_TOKEN, REFRESH_TOKEN} from '../../dependencies/Auth/cfg/cookie.js';
import {signInEmailLimiter, signInIpLimiter, signUpEmailLimiter, signUpIpLimiter} from '../../limiter/rateLimiters.js';
import type {TGender} from '../../types/unions.js';

export const authRouter = express.Router();

const registerConfig: ObjectRequirements = {
  personal: {
    type: 'object',
    requirements: {
      first_name: {
        type: 'string',
        requirements: {
          minLength: PERSONAL_CONFIG.FIRST_NAME.MIN,
          maxLength: PERSONAL_CONFIG.FIRST_NAME.MAX,
          regex: PERSONAL_CONFIG.FIRST_NAME.REGEX,
          canBeNull: false

        }
      },
      last_name: {
        type: 'string',
        requirements: {
          minLength: PERSONAL_CONFIG.LAST_NAME.MIN,
          maxLength: PERSONAL_CONFIG.LAST_NAME.MAX,
          regex: PERSONAL_CONFIG.LAST_NAME.REGEX,
          canBeNull: false,
        }
      },
      living_place: {
        type: 'string',
        requirements: {
          minLength: PERSONAL_CONFIG.LIVING_PLACE.MIN,
          maxLength: PERSONAL_CONFIG.LIVING_PLACE.MAX,
          canBeNull: true
        }
      },
      birth_date: {
        type: 'date',
        requirements: {
          minAge: 16,
          maxAge: 99,
          canBeNull: true
        }
      },
      gender: {
        type: 'string',
        requirements: {
          canBeNull: true,
          expectedValues: ['Prefer not to say', 'Female', 'Male'] as TGender[]
        }
      }
    }
  },
  account: {
    type: 'object',
    requirements: {
      email: {
        type: 'string',
        requirements: {
          minLength: ACCOUNT_CONFIG.EMAIL.MIN,
          maxLength: ACCOUNT_CONFIG.EMAIL.MAX,
          regex: ACCOUNT_CONFIG.EMAIL.REGEX,
          canBeNull: false
        }
      },
      password: {
        type: 'string',
        requirements: {
          minLength: ACCOUNT_CONFIG.PASSWORD.MIN,
          maxLength: ACCOUNT_CONFIG.PASSWORD.MAX,
          canBeNull: false,
          maxBytes:ACCOUNT_CONFIG.PASSWORD.MAX_BYTES
        }
      }
    }
  }
};

const loginConfig: ObjectRequirements = {
  email: {
    type: 'string',
    requirements: {
      minLength: ACCOUNT_CONFIG.EMAIL.MIN,
      maxLength: ACCOUNT_CONFIG.EMAIL.MAX,
      regex: ACCOUNT_CONFIG.EMAIL.REGEX,
      canBeNull: false
    },
  },
  password: {
    type: 'string',
    requirements: {
      minLength: ACCOUNT_CONFIG.PASSWORD.MIN,
      maxLength: ACCOUNT_CONFIG.PASSWORD.MAX,
      canBeNull: false
    },
  },
}; //TODO: Move to separate file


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
