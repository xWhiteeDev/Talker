import type {NextFunction, Request, Response} from "express";
import {ErrorHandler} from '../../handlers/errorHandler.js';
import {isNumberCorrect} from "../../helpers/char.js";

export function validateOtherUser() {
    return async (req: Request, _res: Response, next: NextFunction) => {
        const otherId: number = Number(req.body.profileId);
        const isOtherIdValid = isNumberCorrect(otherId)
        if (!isOtherIdValid) {
            next(new ErrorHandler('The profileId param is not a number!', 400));
            return false;
        }
        next();
        return true;
    };

}