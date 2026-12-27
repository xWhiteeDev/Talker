import type {IActiveFriendsController, IActiveFriendsService} from './types.js'
import type {CurrentUser} from "../Account/types.js";
import type {NextFunction, Request, Response} from "express";
import {ErrorHandler} from "../../handlers/errorHandler.js";

export class ActiveFriendsController implements IActiveFriendsController {
    constructor (private readonly activeFriendsService:IActiveFriendsService) {
    }
    async findOnlineFriends(req:Request, res:Response, next:NextFunction): Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) throw new ErrorHandler('Unauthorized', 401);
            const result = await this.activeFriendsService.findOnline(user.id);
            res.status(200).json({success:true,data:result});
            return !!result
        } catch (e) {
            console.error(e)
            next(e)
            return false
        }
    }
}