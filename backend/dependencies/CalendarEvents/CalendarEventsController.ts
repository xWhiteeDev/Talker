import type {
    CalendarEventInsertDTO,
     ICalendarEventController, ICalendarEventService
} from "./types.js";
import type {Request,Response,NextFunction} from "express";
import type {CurrentUser} from "../Account/types.js";
import {ErrorHandler} from "../../handlers/errorHandler.js";
import {isNumberCorrect} from "../../helpers/char.js";

export class CalendarEventsController implements ICalendarEventController {
    constructor (private service:ICalendarEventService) {}
   async addEvent(req: Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler('Unauthorized', 401);
            }
            if (!req.body) {
                throw new ErrorHandler('Bad request', 400);
            }
            const payload:CalendarEventInsertDTO = {...req.body, created_by:user.id};
            const result = await this.service.insertEvent(payload)
            const isOperationSucceed = result !== undefined
            if (!isOperationSucceed) throw new ErrorHandler('Bad request', 400)
            await res.status(200).json({success:true,data:result})
            return true
        } catch (e) {
            console.log(e)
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
            const {id} = req.params;
            const parsedId = +id! // ! Middleware checked it

            const isIdentifierValid = isNumberCorrect(parsedId)
            if (!isIdentifierValid) throw new ErrorHandler('Bad request', 400);

            const result = await this.service.deleteByID(user.id,parsedId)
            if (!result) throw new ErrorHandler('Not found', 404)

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
            const events = await this.service.findEventsHostedByFriends(user.id);
            const isOperationSucceed = events !== undefined
            if (!isOperationSucceed) throw new ErrorHandler('Bad request', 400)
            await res.status(200).json({success:true,data:events})
            return true
        } catch (e) {
            console.error(e)
            next(e);
            return false
        }
    }

}