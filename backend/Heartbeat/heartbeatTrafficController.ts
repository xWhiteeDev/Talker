import type {NextFunction, Request, Response} from "express";
import type {CurrentUser} from "../dependencies/Account/types.js";
import {ErrorHandler} from "../handlers/errorHandler.js";
import type {IHeartbeatTrafficController, IHeartbeatTrafficService} from "./types.js";

export class HeartbeatTrafficController implements IHeartbeatTrafficController{
    constructor(private readonly heartbeatTrafficService:IHeartbeatTrafficService) {

    }
    async heartbeatSign(req:Request,res:Response,next:NextFunction):Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw  new ErrorHandler('Unauthorized', 401);
            }
            const result = await this.heartbeatTrafficService.receiveHeartbeat(user.id);
            res.status(200).json({success:true,data:result})
            return result

        } catch (e) {
            console.error(e);
            next(e);
            return false
        }
    }
}
