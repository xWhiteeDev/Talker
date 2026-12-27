import {Router} from 'express'
import {isAccessTokenActive} from '../../middleware/middleware.js'
import {activeFriendsController} from "../../loader/dependencyLoader.js";
export const activeFriendsRouter = Router();


activeFriendsRouter.get('/', isAccessTokenActive(), async (req,res,next) => {
    await  activeFriendsController.findOnlineFriends(req,res,next)
})