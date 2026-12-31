import type {NextFunction, Request, Response} from "express";

export interface IHeartbeatTrafficService {
    setHeartbeatStatus(clientId:number,status:boolean):Promise<boolean>;
    checkRegistry(clientId:number):Promise<boolean>;
    updateRegistry(clientId:number,row:Heartbeat,shouldIncrementAttempts?:boolean, shouldClearRegistry?:boolean ):boolean
    deleteFromRegistry(clientId:number):boolean;
    receiveHeartbeat(clientId:number):Promise<boolean>
}
export interface IHeartbeatTrafficController {
    heartbeatSign(req:Request,res:Response,next:NextFunction):Promise<boolean>
}

export interface IHeartbeatTrafficRepository {
    markUserStatus(clientId:number,status:boolean):Promise<boolean>
}

export interface Heartbeat {
    lastSeen:number;
    attempts:number;
}