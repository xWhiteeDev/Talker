import {Router} from "express";
import {isAccessTokenActive} from "../../middleware/middleware.js";
import {profileController} from "../../loader/dependencyLoader.js";


export const profileRouter = Router();


profileRouter.get('/posts', isAccessTokenActive(), async (req, res, next) => {
    await profileController.getPosts(req, res, next);
});
profileRouter.get('/friends', isAccessTokenActive(), async (req, res, next) => {
    await profileController.getFriends(req, res, next);
}); 
profileRouter.get('/header', isAccessTokenActive(), async (req, res, next) => {
    await profileController.getHeader(req, res, next);
}); 
profileRouter.get('/info', isAccessTokenActive(), async (req, res, next) => {
    await profileController.getInfo(req, res, next);
});