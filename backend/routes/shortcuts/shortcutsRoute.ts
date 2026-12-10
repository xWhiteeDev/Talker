import {Router} from "express";
import {shortcutsController} from "../../loader/dependencyLoader.js";
import {isAccessTokenActive} from "../../middleware/middleware.js";

export const shortcutsRouter = Router();


shortcutsRouter.get('/fresh', isAccessTokenActive(),async (req,res,next) => {
   await shortcutsController.reload(req,res,next)
})