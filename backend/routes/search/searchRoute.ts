import {Router, type Request,type Response,type NextFunction} from "express";
import {isAccessTokenActive, isQueryDataValid} from "../../middleware/middleware.js";
import {searchController} from "../../loader/dependencyLoader.js";
import {searchConfig} from "../../middleware/middlewareConfigs/search.config.js";

export const searchRouter = Router()

searchRouter.get('/',isAccessTokenActive(),isQueryDataValid(searchConfig),  async (req:Request,res:Response,next:NextFunction)=> {
    await searchController.getByCriteria(req,res,next)
})