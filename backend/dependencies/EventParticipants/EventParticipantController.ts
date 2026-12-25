import type {
    EventParticipantInsertDTO,
    EventParticipantModifyPayload, IEventParticipantController, IEventParticipantService
} from "./types.js";
import type {Request,Response,NextFunction} from "express";
import type {CurrentUser} from "../Account/types.js";
import {ErrorHandler} from "../../handlers/errorHandler.js";

export class EventParticipantController implements  IEventParticipantController {
    constructor(private service: IEventParticipantService) {
    }
    async acceptJoinRequest(req: Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser
            if (!user) {
                throw  new ErrorHandler('Unauthorized', 401)
            }
            const payload:EventParticipantModifyPayload = req.body;
            const result = await this.service.updateEventParticipant(user.id,payload.event_id,'accepted');
            res.status(200).json({success:true,data:result})
            return !!result
        } catch(e) {
            console.error(e)
            next(e)
            return  false
        }
    }

    async addParticipant(req: Request, res: Response, next: NextFunction): Promise<boolean> {
       try {
           const user:CurrentUser | undefined = req.currentUser
           if (!user) {
               throw  new ErrorHandler('Unauthorized', 401)
           }
           const payload:EventParticipantInsertDTO = req.body;
           const result = await this.service.insertParticipant(payload);
           res.status(200).json({success:true,data:result})
           return result
       } catch(e) {
           console.error(e)
           next(e)
           return  false
       }
    }
    async rejectJoinRequest(req: Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser
            if (!user) {
                throw  new ErrorHandler('Unauthorized', 401)
            }
            const payload:EventParticipantModifyPayload = req.body;
            const result = await this.service.updateEventParticipant(user.id,payload.event_id,'rejected');
            res.status(200).json({success:true,data:result})
            return !!result
        } catch(e) {
            console.error(e)
            next(e)
            return  false
        }
    }
    async getEventsInvites(req:Request,res:Response,next:NextFunction):Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw  new ErrorHandler('Unauthorized',401);
            }
            const result = await  this.service.findParticipantRows(user.id,'awaiting');
            res.status(200).json({success:true,data:result});
            return result.length > 0
        } catch (e) {
            console.error(e)
            next(e);
            return false
        }
    }

}