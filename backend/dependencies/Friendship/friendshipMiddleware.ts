import type {NextFunction, Request, Response} from "express";
import {ErrorHandler} from '../../handlers/errorHandler.js';

export function validateOtherUser() {
    return async (req: Request, _res: Response, next: NextFunction) => {
        const otherId: number = Number(req.body.profileID);
        console.log(req.body.profileID)
        if (isNaN(otherId)) {
            next(new ErrorHandler('The other_id param is not a number!', 400));
            return;
        }
        next();
        return;
    };

}