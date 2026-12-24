import {Router} from "express";
import {isAccessTokenActive, isDataValid, isQueryDataValid} from "../../middleware/middleware.js";
import {profileController} from "../../loader/dependencyLoader.js";
import {favoriteProfileController} from '../../loader/dependencyLoader.js'
import {
    favoriteProfileDeleteConfig,
    favoriteProfileInsertConfig,
    profileFetchingDataConfig
} from "../../middleware/middlewareConfigs/profileConfig.js";


export const profileRouter = Router();


profileRouter.get('/posts/dynamic', isQueryDataValid(profileFetchingDataConfig),isAccessTokenActive(), async (req, res, next) => {
    await profileController.getRelatedWithAuthor(req, res, next);
});
profileRouter.get('/friends',isQueryDataValid(profileFetchingDataConfig) ,isAccessTokenActive(), async (req, res, next) => {
    await profileController.getFriends(req, res, next);
}); 
profileRouter.get('/header',isQueryDataValid(profileFetchingDataConfig) ,isAccessTokenActive(), async (req, res, next) => {
    await profileController.getHeader(req, res, next);
}); 
profileRouter.get('/info', isQueryDataValid(profileFetchingDataConfig),isAccessTokenActive(), async (req, res, next) => {
    await profileController.getInfo(req, res, next);
});

profileRouter.post('/favoriteProfile', isDataValid(favoriteProfileInsertConfig), isAccessTokenActive(), async (req,res,next)=>{
    await favoriteProfileController.addFavoriteProfile(req,res,next)
})
profileRouter.delete('/favoriteProfile/:favorite_user_id', isQueryDataValid(favoriteProfileDeleteConfig), isAccessTokenActive(), async (req,res,next)=>{
    await favoriteProfileController.removeFavoriteProfile(req,res,next)
})