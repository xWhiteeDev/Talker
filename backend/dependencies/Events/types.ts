import type {RowDataPacket} from "mysql2";
import type {Request, Response,NextFunction} from "express"
export interface Event {
    id:number;
    name:string;
    execute_date:string;
}
export interface EventRow extends RowDataPacket, Event {}

export interface EventSearchOptions {
    columnName: keyof Event;
    filter:Event[keyof Event];
    columnsInReturn:(keyof Event)[];
}
export interface EventInsertDTO extends Omit<Event,'id'> {}
export interface EventUpdateDTO extends Partial<EventInsertDTO>{
    id:number
}

export interface IEventsRepository {
    findAll():Promise<Event[]>;
    findOne(options:EventSearchOptions):Promise<Event | undefined>;
    insert(document:EventInsertDTO):Promise<boolean>;
    update(document:EventUpdateDTO):Promise<boolean>;
    delete(options:Omit<EventSearchOptions,'columnsInReturn'>):Promise<boolean>;
    findLatest():Promise<Event[]>;
}
export interface IEventsService {
    findAll():Promise<Event[]>;
    findOne(options:EventSearchOptions):Promise<Event | undefined>;
    insert(document:EventInsertDTO):Promise<boolean>;
    update(document:EventUpdateDTO):Promise<boolean>;
    findLatest():Promise<Event[]>;
    delete(options:Omit<EventSearchOptions,'columnsInReturn'>):Promise<boolean>;
}

export interface IEventsController {
    registerNewEvent(req:Request, res:Response, next:NextFunction):Promise<boolean>;
    getLatestEvents(req:Request, res:Response, next:NextFunction):Promise<Event[] | undefined>;
}

export interface IEventPayload {
    name:string;
    execute_date:string;
}