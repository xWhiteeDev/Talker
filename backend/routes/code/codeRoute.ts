import {Router} from "express";
import {resendCodeEmailLimiter, resendCodeIpLimiter} from "../../limiter/rateLimiters.js";
import {codeController} from "../../loader/dependencyLoader.js";
import {verifyConfirmationRequest} from "../../middleware/middleware.js";
import type {ObjectRequirements} from "../../services/types.js";
import {ACCOUNT_CONFIG} from "../../configurations/account.config.js";

export const codeRouter = Router();

const confirmationObjectRequirements: ObjectRequirements = {
    email: {
        type: 'string',
        requirements: {
            minLength: ACCOUNT_CONFIG.EMAIL.MIN,
            maxLength: ACCOUNT_CONFIG.EMAIL.MAX,
            regex: ACCOUNT_CONFIG.EMAIL.REGEX,
            canBeNull: false,
            trimmed: true,
        }
    },
    code: {
        type: 'string',
        requirements: {
            minLength: ACCOUNT_CONFIG.CODE.MIN,
            maxLength: ACCOUNT_CONFIG.CODE.MAX,
            canBeNull: false,
            regex: ACCOUNT_CONFIG.CODE.REGEX
        }
    },

};

const resendCodeObjectRequirements: ObjectRequirements = {
    email: {
        type: 'string',
        requirements: {
            minLength: ACCOUNT_CONFIG.EMAIL.MIN,
            maxLength: ACCOUNT_CONFIG.EMAIL.MAX,
            regex: ACCOUNT_CONFIG.EMAIL.REGEX,
            canBeNull: false,
            trimmed: true
        }
    }
};

codeRouter.post('/resendCode', resendCodeIpLimiter, resendCodeEmailLimiter, verifyConfirmationRequest(resendCodeObjectRequirements), async (req, res, next) => {
    await codeController.resendVerificationCode(req, res, next);
});

codeRouter.post('/confirmCode', verifyConfirmationRequest(confirmationObjectRequirements), async (req, res, next) => {
    await codeController.confirmCode(req, res, next);
});