import type {IEventsController, IEventsService, Event, EventInsertDTO} from "./types.js";
import type {Request,Response,NextFunction} from 'express'
import type {CurrentUser} from "../Account/types.js";
import {ErrorHandler} from "../../handlers/errorHandler.js";
export class EventsController implements IEventsController {
    constructor(private eventsService:IEventsService) {}
    async getLatestEvents(req: Request, res: Response, next: NextFunction): Promise<Event[] | undefined> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler(`Unauthorized`, 401, true);
            }
            const result = await this.eventsService.findLatest();
            res.status(200).json({success: true, data: result});
            return result

        } catch (e) {
            next(e);
            return undefined
        }
    }

    async registerNewEvent(req: Request, res: Response, next: NextFunction): Promise<boolean> {
       try {
           const user:CurrentUser | undefined = req.currentUser;
           if (!user) {
               throw new ErrorHandler(`Unauthorized`, 401,true);
           }
           const payload:EventInsertDTO = req.body;
           const result = await this.eventsService.insert(payload)
           res.status(200).json({success: true, data: result});
           return result
       } catch (e) {
           next(e);
           return  false
       }
    }

}