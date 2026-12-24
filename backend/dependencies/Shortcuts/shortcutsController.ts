import type {IShortcutsController} from "./types.js";
import type {NextFunction, Request, Response} from "express";
import type {ShortcutsService} from "./shortcutsService.js";
import type {CurrentUser} from "../Account/types.js";
import type {IPinnedPostsService} from "../PinnedPosts/types.js";
import {ErrorHandler} from "../../handlers/errorHandler.js";

export class ShortcutsController implements IShortcutsController {
    constructor(private readonly shortcutsService: ShortcutsService, private readonly pinnedPostService:IPinnedPostsService){}
    async reload(req: Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler("Unauthorized", 401);
            }
            const result = await this.shortcutsService.reload(user.id)
            res.status(200).send({success:true,data:result});
            return true
        } catch (e) {
            console.error(e);
            next(e)
            return false
        }

    }
    async getFavoriteProfile(req:Request, res:Response, next:NextFunction) {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler("Unauthorized", 401);
            }
            const result = await this.shortcutsService.getFavoriteProfile(user.id)
            res.status(200).send({success:true,data:result});
            return true
        } catch (e) {
            console.error(e);
            next(e)
            return false
        }
    }
    async getPinnedPost(req:Request, res:Response, next:NextFunction):Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler("Unauthorized", 401);
            }
            const result = await this.pinnedPostService.findByUserId(user.id);
            res.status(200).send({success:true,data:result});
            return true
        } catch (e) {
            console.error(e);
            next(e)
            return false
        }
    }
}