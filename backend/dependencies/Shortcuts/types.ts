import type {NextFunction, Request, Response} from "express";
import type {FriendsByBirthday, PendingRelation} from "../Friendship/types.js";
import type {FavoriteProfileRow} from "../FavoriteProfiles/types.js";

 interface IShortcutsService {
    reload(clientID:number):Promise<ShortcutsPayload | undefined>;
    getFavoriteProfile(clientID:number):Promise<FavoriteProfileRow[]>
 }

interface IShortcutsController {
     reload(req:Request,res:Response,next:NextFunction):Promise<boolean>
     getFavoriteProfile(req:Request, res:Response, next:NextFunction):Promise<boolean>
}
interface ShortcutsPayload {
     birthdays:FriendsByBirthday[];
     requests:PendingRelation[]
}

export type {IShortcutsService,IShortcutsController ,ShortcutsPayload}