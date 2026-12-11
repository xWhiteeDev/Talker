import type {RowDataPacket} from "mysql2";
import type {Response,Request,NextFunction} from "express";

export interface FavoriteProfile {
    id:number;
    user_id:number;
    favorite_id:number;
}
export interface FavoriteProfileRow extends FavoriteProfile, RowDataPacket {

}

export interface FavoriteProfilesInsertDTO extends Omit<FavoriteProfile, 'id'> {}

export interface IFavoriteProfilesRepository {
    findByUserID(userID:number, limit:number): Promise<FavoriteProfileRow[]>;
    insert(dto:FavoriteProfilesInsertDTO): Promise<boolean>
    delete(userID:number,targetId:number): Promise<boolean>;
}
export interface IFavoriteProfilesService extends IFavoriteProfilesRepository {}

export interface IFavoriteProfilesController {
    getUserFavoriteProfiles(req:Request, res:Response, next:NextFunction):Promise<boolean>;
    addFavoriteProfile(req:Request, res:Response, next:NextFunction):Promise<boolean>;
    removeFavoriteProfile(req:Request, res:Response, next:NextFunction):Promise<boolean>;
}

