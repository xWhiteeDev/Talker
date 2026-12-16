import type {RowDataPacket} from "mysql2";
import type {Request,Response, NextFunction} from "express";

export interface ImportantEvents {
    id:number;
    name:string;
    date:string;
    created_by:number;
}
export interface ImportantEventsRow extends RowDataPacket {}

export interface ImportantEventsInsertDTO extends Omit<ImportantEvents,'id'> {}
export interface ImportantEventsUpdateDTO extends Partial<Pick<ImportantEvents, 'name' | 'date'>> {}

export interface IImportantEventsRepository {
    findAll(): Promise<ImportantEvents[]>
    findById(id: number): Promise<ImportantEvents | undefined>;
    findByName(name: string): Promise<ImportantEvents[]>;
    findByCreator(creatorID:number): Promise<ImportantEvents[]>;
    findHostedByFriends(clientID:number): Promise<ImportantEvents[]>;

    insert(dto:ImportantEventsInsertDTO): Promise<boolean>;
    update(dto:ImportantEventsUpdateDTO): Promise<boolean>
    deleteByID(id:number): Promise<boolean>;
    deleteAllClientEvents(clientID:number): Promise<boolean>;
}

export interface IImportantEventsService {
    findAllEvents(): Promise<ImportantEvents[]>
    findEventById(id: number): Promise<ImportantEvents | undefined>;
    findEventsByName(name: string): Promise<ImportantEvents[]>;
    findEventsByCreator(creatorID:number): Promise<ImportantEvents[]>;
    findEventsHostedByFriends(clientID:number): Promise<ImportantEvents[]>;

    insertEvent(dto:ImportantEventsInsertDTO): Promise<boolean>;
    updateEvent(dto:ImportantEventsUpdateDTO): Promise<boolean>
    deleteByID(id:number): Promise<boolean>;
    deleteAllClientEvents(clientID:number): Promise<boolean>;
}


export interface IImportantEventsController{
 addEvent(req:Request, res:Response, next:NextFunction): Promise<boolean>;
 findFriendEvents(req:Request, res:Response, next:NextFunction): Promise<boolean>;
 deleteEvent(req:Request, res:Response, next:NextFunction): Promise<boolean>;
}