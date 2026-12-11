import type {FavoriteProfilesInsertDTO, IFavoriteProfilesController, IFavoriteProfilesService} from "./types.js";
import type {Response,Request, NextFunction} from "express";
import type {CurrentUser} from "../Account/types.js";
import {ErrorHandler} from "../../handlers/errorHandler.js";

export class FavoriteProfilesController implements IFavoriteProfilesController {
    constructor(private favoriteProfilesService: IFavoriteProfilesService) {}

    async addFavoriteProfile(req: Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler("Unauthorized" , 401);
            }
            const payload:FavoriteProfilesInsertDTO = req.body;
            const result = await this.favoriteProfilesService.insert(payload);
            res.status(200).json({success:true, data:result});
            return result
        } catch (e) {
            next(e);
            return false
        }
    }

    async getUserFavoriteProfiles(req: Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler("Unauthorized" , 401);
            }
            const result = await this.favoriteProfilesService.findByUserID(user.id,5);
            res.status(200).json({success:true, data:result});
            return !!result
        } catch (e) {
            next(e);
            return false
        }
    }

    async removeFavoriteProfile(req: Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler("Unauthorized" , 401);
            }
            const targetId:number = req.body.targetId;
            const result = await this.favoriteProfilesService.delete(user.id,targetId);
            res.status(200).json({success:true, data:result});
            return result
        }
        catch (e) {
            next(e);
            return false
        }
    }
}