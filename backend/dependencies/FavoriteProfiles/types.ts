import type {RowDataPacket} from "mysql2";
import type {Response,Request,NextFunction} from "express";

export interface FavoriteProfile {
  favorite_user_full_name:string;
  favorite_user_id:number;
  favorite_user_avatar:string;

}
export interface FavoriteProfileRow extends FavoriteProfile, RowDataPacket {

}

export interface FavoriteProfileDTO {
    client_id:number
    favorite_user_id:number;
}




export interface IFavoriteProfilesRepository {
    findByUserID(userID:number, limit:number): Promise<FavoriteProfileRow[]>;
    insert(dto:FavoriteProfileDTO): Promise< number | undefined>;
    findRecord(userID:number,favoriteUserID:number):Promise<FavoriteProfileRow | undefined>
    findByID(rowId:number):Promise<FavoriteProfileRow | undefined>
    delete(dto:FavoriteProfileDTO): Promise<number | undefined>;
}
export interface IFavoriteProfilesService  {
    findByUserID(userID:number, limit:number): Promise<FavoriteProfileRow[]>;
    findRecord(userID:number,favoriteUserID:number):Promise<FavoriteProfileRow | undefined>
    findByID(rowId:number):Promise<FavoriteProfileRow | undefined>
    delete(dto:FavoriteProfileDTO): Promise<number | undefined>;
    insert(dto:FavoriteProfileDTO): Promise<FavoriteProfile | undefined>;

}

export interface IFavoriteProfilesController {
    getUserFavoriteProfiles(req:Request, res:Response, next:NextFunction):Promise<boolean>;
    addFavoriteProfile(req:Request, res:Response, next:NextFunction):Promise<boolean>;
    removeFavoriteProfile(req:Request, res:Response, next:NextFunction):Promise<boolean>;
}

