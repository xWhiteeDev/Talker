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


profileRouter.get('/posts/dynamic', isAccessTokenActive(),isQueryDataValid(profileFetchingDataConfig), async (req, res, next) => {
    await profileController.getRelatedWithAuthor(req, res, next);
});
profileRouter.get('/friends',isAccessTokenActive(),isQueryDataValid(profileFetchingDataConfig) , async (req, res, next) => {
    await profileController.getFriends(req, res, next);
}); 
profileRouter.get('/header',isAccessTokenActive(),isQueryDataValid(profileFetchingDataConfig) , async (req, res, next) => {
    await profileController.getHeader(req, res, next);
}); 
profileRouter.get('/info', isAccessTokenActive(),isQueryDataValid(profileFetchingDataConfig), async (req, res, next) => {
    await profileController.getInfo(req, res, next);
});

profileRouter.post('/favoriteProfile',isAccessTokenActive(), isDataValid(favoriteProfileInsertConfig), async (req,res,next)=>{
    await favoriteProfileController.addFavoriteProfile(req,res,next)
})
profileRouter.delete('/favoriteProfile/:favorite_user_id', isAccessTokenActive(),isQueryDataValid(favoriteProfileDeleteConfig), async (req,res,next)=>{
    await favoriteProfileController.removeFavoriteProfile(req,res,next)
})