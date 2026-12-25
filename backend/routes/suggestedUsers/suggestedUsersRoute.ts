import {Router} from "express";
import {isAccessTokenActive} from "../../middleware/middleware.js";
import {suggestedUsersController} from "../../loader/dependencyLoader.js";

export const suggestedUsersRouter = Router();

suggestedUsersRouter.get('/', isAccessTokenActive(), async (req,res,next)=>{
    await suggestedUsersController.getSuggestedUsers(req,res,next)
})