import type {RowDataPacket} from "mysql2";
import type {Request,Response, NextFunction} from "express";
import type {TExecutor} from "../../database/helper/transactionRunner.js";

export interface CalendarDTO {
    id:number;
    name:string;
    date:string;
    created_by:number;
}

export interface CalendarEventInsertDTO extends Omit<CalendarDTO,'id'> {}
export interface CalendarEventUpdateDTO extends Partial<Pick<CalendarDTO, 'name' | 'date'>> {}

export interface ICalendarEventRepository {
    findById(id: number): Promise<CalendarEventItem | undefined>;
    findHostedByFriends(clientID:number): Promise<CalendarEvents | undefined>
    insert(dto:CalendarEventInsertDTO,executor:TExecutor): Promise<number | null>;
    update(userId:number,id:number,dto:CalendarEventUpdateDTO): Promise<boolean>
    deleteByID(userId:number,id:number): Promise<boolean>;
    deleteAllClientEvents(clientID:number): Promise<boolean>;
}

export interface ICalendarEventService {
    findEventById(id: number): Promise<CalendarEventItem | undefined>;
    findEventsHostedByFriends(clientID:number): Promise<CalendarEvents | undefined>;
    insertEvent(dto:CalendarEventInsertDTO): Promise<CalendarEventItem | undefined>;
    updateEvent(userId:number,id:number, dto:CalendarEventUpdateDTO): Promise<boolean>
    deleteByID(userId:number,id:number): Promise<boolean>;
    deleteAllClientEvents(clientID:number): Promise<boolean>;
}


export interface ICalendarEventController{
 addEvent(req:Request, res:Response, next:NextFunction): Promise<boolean>;
 findFriendEvents(req:Request, res:Response, next:NextFunction): Promise<boolean>;
 deleteEvent(req:Request, res:Response, next:NextFunction): Promise<boolean>;
}


export interface CalendarEventItem {
    event_id:number;
    event_name:string;
    creator_name:string;
    creator_id:number;
    creator_avatar:string;
    day_of_month:number;
}

export interface CalendarEventItemPacket extends RowDataPacket, CalendarEventItem {}

export interface CalendarEvents  {
    friends_events?:CalendarEventItem[];
    user_events?:CalendarEventItem[]
}


export interface CalendarEventsResponsePacket extends  CalendarEvents, RowDataPacket {
}