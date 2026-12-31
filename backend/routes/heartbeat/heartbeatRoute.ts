import {type NextFunction, type Request, type Response, Router} from "express";
import {isAccessTokenActive} from "../../middleware/middleware.js";
import {heartbeatController} from "../../loader/dependencyLoader.js";

export const heartbeatRouter = Router();

heartbeatRouter.post('/', isAccessTokenActive(), async (req:Request,res:Response,next:NextFunction)=>{
   await heartbeatController.heartbeatSign(req,res,next)
})