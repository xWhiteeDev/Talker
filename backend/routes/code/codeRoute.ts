import {Router} from "express";
import {resendCodeEmailLimiter, resendCodeIpLimiter} from "../../limiter/rateLimiters.js";
import {codeController} from "../../loader/dependencyLoader.js";
import {verifyConfirmationRequest} from "../../middleware/middleware.js";
import {
    confirmationObjectRequirements,
    resendCodeObjectRequirements
} from "../../middleware/middlewareConfigs/codeConfirmation.config.js";

export const codeRouter = Router();


codeRouter.post('/resendCode', resendCodeIpLimiter, resendCodeEmailLimiter, verifyConfirmationRequest(resendCodeObjectRequirements), async (req, res, next) => {
    await codeController.resendVerificationCode(req, res, next);
});

codeRouter.post('/confirmCode', verifyConfirmationRequest(confirmationObjectRequirements), async (req, res, next) => {
    await codeController.confirmCode(req, res, next);
});