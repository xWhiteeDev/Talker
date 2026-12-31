import type {RowDataPacket} from "mysql2";
import type {NextFunction, Request, Response} from "express";

export interface ISuggestedUsersRepository {
    findSuggested(userId:number,limit?:number):Promise<SuggestedUser[]>;
}

export interface ISuggestedUsersService extends ISuggestedUsersRepository {}

export interface  ISuggestedUsersController  {
    getSuggestedUsers(req:Request, res:Response, next:NextFunction) :Promise<boolean>
}
export interface SuggestedUser {
    mutual_friend_id:number;
    mutual_friend_full_name:string;
    mutual_friend_avatar:string;
    mutual_friend_username:string;
    mutual_friends_count:number
}

export interface SuggestedUserRow extends RowDataPacket {
    result:SuggestedUser[]
}