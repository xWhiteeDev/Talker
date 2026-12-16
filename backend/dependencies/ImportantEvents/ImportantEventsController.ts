import type {IImportantEventsController, IImportantEventsService, ImportantEventsInsertDTO} from "./types.js";
import type {Request,Response,NextFunction} from "express";
import type {CurrentUser} from "../Account/types.js";
import {ErrorHandler} from "../../handlers/errorHandler.js";

export class ImportantEventsController implements IImportantEventsController {
    constructor (private service:IImportantEventsService) {}
   async addEvent(req: Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler('Unauthorized', 401);
            }
            const payload:ImportantEventsInsertDTO = {...req.body, created_by:user.id};
            if (!payload) {
                throw new ErrorHandler('Bad request', 400);
            }
            const result = await this.service.insertEvent(payload)
            await res.status(200).json({success:true,data:result})
            return true
        } catch (e) {
            next(e);
            return false
        }
    }

    async deleteEvent(req:Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler('Unauthorized', 401);
            }
            const {id} = req.body;
            if (id < 0 || isNaN(id) ) {
                throw new ErrorHandler('Bad request', 400);
            }
            const result = await this.service.deleteByID(id)
            await res.status(200).json({success:true,data:result})
            return true
        } catch (e) {
            next(e);
            return false
        }
    }

    async findFriendEvents(req: Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler('Unauthorized', 401);
            }
            const result = await this.service.findEventsHostedByFriends(user.id)
            await res.status(200).json({success:true,data:result})
            return true
        } catch (e) {
            next(e);
            return false
        }
    }

}