import type {RowDataPacket} from 'mysql2';
import type {Request,Response,NextFunction} from 'express'
export interface ActiveFriend {
    isOnline:boolean;
    active_friend_id:number;
    active_friend_full_name:string;
    active_friend_username:string;
    active_friend_avatar:string;
}

export interface ActiveFriendRow extends RowDataPacket {

}

export interface IActiveFriendsRepository {
    findOnline(userId:number):Promise<ActiveFriend[]>
}
export interface IActiveFriendsService extends IActiveFriendsRepository {}
export interface IActiveFriendsController {
    findOnlineFriends(req:Request,res:Response,next:NextFunction):Promise<boolean>
}