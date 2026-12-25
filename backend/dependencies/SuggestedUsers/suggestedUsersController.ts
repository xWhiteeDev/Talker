import type {ISuggestedUsersController, ISuggestedUsersService} from "./types.js";
import type {NextFunction,Response,Request} from "express";
import type {CurrentUser} from "../Account/types.js";
import {ErrorHandler} from "../../handlers/errorHandler.js";

export class SuggestedUsersController implements ISuggestedUsersController {
    constructor (private readonly suggestedUsersService:ISuggestedUsersService) {
    }

    async getSuggestedUsers(req: Request, res: Response, next: NextFunction): Promise<boolean> {
       try {
           const user:CurrentUser | undefined = req.currentUser;
           if (!user) {
               throw new ErrorHandler('Unauthorized', 401);
           }
           const result = await this.suggestedUsersService.findSuggested(user.id);

           res.status(200).json({success:true,data:result})
           return !!result
       } catch (e) {
            console.error(e);
            next(e);
            return false
       }
    }
}