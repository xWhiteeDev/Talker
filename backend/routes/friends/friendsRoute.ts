import express from 'express';
import {validateOtherUser} from '../../dependencies/Friendship/friendshipMiddleware.js';
import {friendsController} from '../../loader/dependencyLoader.js';
import {isAccessTokenActive, isDataValid} from '../../middleware/middleware.js';
import {friendshipsConfig} from "../../middleware/middlewareConfigs/friendships.config.js";

export const friendsRouter = express.Router();


friendsRouter.post('/', isDataValid(friendshipsConfig),isAccessTokenActive(), validateOtherUser(), async (req, res, next) => {
    await friendsController.setRelation(req, res, next);
});

friendsRouter.patch('/',isDataValid(friendshipsConfig), isAccessTokenActive(), validateOtherUser(), async (req, res, next) => {
    await friendsController.acceptRelation(req, res, next);
});
friendsRouter.delete('/', isDataValid(friendshipsConfig), isAccessTokenActive(), validateOtherUser(), async (req, res, next) => {
    await friendsController.removeRelation(req, res, next);
});
