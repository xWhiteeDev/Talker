import type {RowDataPacket} from "mysql2";
import type {NextFunction, Request, Response} from "express";
import type {CalendarEventItem} from "../CalendarEvents/types.js";

type TEventParticipantStatus = 'accepted' | 'ignored' | 'rejected' | 'awaiting'

export interface EventParticipant {
    event_id:number;
    participant_id:number;
    participant_name:string;
    status:TEventParticipantStatus
}

export interface EventParticipantRow extends RowDataPacket, EventParticipant {}

export interface EventParticipantInsertDTO extends Omit<EventParticipant, 'id'> {}


export interface IEventParticipantRepository {
    findParticipant(participant_id:number, event_id:number): Promise<EventParticipant[]>;
    findById(id:number):Promise<EventParticipant[]>;
    findParticipantRows(participant_id:number, status:TEventParticipantStatus):Promise<EventParticipant[]>
    findByStatusInEvent(event_id:number, status:TEventParticipantStatus):Promise<EventParticipant[]>;
    isParticipantInEvent(participant_id:number,event_id:number): Promise<boolean>
    insertParticipant(dto:EventParticipantInsertDTO): Promise<boolean>;
    updateParticipant(participant_id: number, event_id: number, status: TEventParticipantStatus): Promise<boolean>;
    deleteParticipant(participant_id:number, event_id:number):Promise<boolean>
}

export interface IEventParticipantService extends Omit<IEventParticipantRepository, 'updateParticipant'> {
    findParticipant(participant_id:number, event_id:number): Promise<EventParticipant[]>;
    findById(id:number):Promise<EventParticipant[]>;
    findParticipantRows(participant_id:number, status:TEventParticipantStatus):Promise<EventParticipant[]>
    findByStatusInEvent(event_id:number, status:TEventParticipantStatus):Promise<EventParticipant[]>;
    isParticipantInEvent(participant_id:number,event_id:number): Promise<boolean>
    insertParticipant(dto:EventParticipantInsertDTO): Promise<boolean>;
    updateParticipant(participant_id: number, event_id: number, status: TEventParticipantStatus): Promise<CalendarEventItem | undefined>;
    deleteParticipant(participant_id:number, event_id:number):Promise<boolean>}

export interface IEventParticipantController {
    addParticipant(req:Request, res:Response, next:NextFunction):Promise<boolean>;
    acceptJoinRequest(req:Request, res:Response, next:NextFunction): Promise<boolean>;
    rejectJoinRequest(req:Request, res:Response, next:NextFunction):Promise<boolean>;
    getEventsInvites(req:Request,res:Response,next:NextFunction):Promise<boolean>
}

export interface EventParticipantModifyPayload {
    status:TEventParticipantStatus;
    event_id:number
}

export interface EventParticipant {
    inviter_avatar:string;
    inviter_name:string;
    inviter_id:number;
    event_name:string;
    start_date:string;
    event_id:number
}