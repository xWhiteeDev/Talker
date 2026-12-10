import type {IShortcutsController} from "./types.js";
import type {NextFunction, Request, Response} from "express";
import type {ShortcutsService} from "./shortcutsService.js";
import type {CurrentUser} from "../Account/types.js";

export class ShortcutsController implements IShortcutsController {
    constructor(private readonly shortcutsService: ShortcutsService){}
    async reload(req: Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user:CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new Error("Method not implemented.");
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
}