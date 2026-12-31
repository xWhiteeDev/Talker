import express from 'express';
import {validateOtherUser} from '../../dependencies/Friendship/friendshipMiddleware.js';
import {friendsController} from '../../loader/dependencyLoader.js';
import {isAccessTokenActive, isDataValid} from '../../middleware/middleware.js';
import {friendshipsConfig} from "../../middleware/middlewareConfigs/friendships.config.js";

export const friendsRouter = express.Router();


friendsRouter.post('/',isAccessTokenActive(), isDataValid(friendshipsConfig), validateOtherUser(), async (req, res, next) => {
    await friendsController.setRelation(req, res, next);
});

friendsRouter.patch('/',isAccessTokenActive(),isDataValid(friendshipsConfig),  validateOtherUser(), async (req, res, next) => {
    await friendsController.acceptRelation(req, res, next);
});
friendsRouter.delete('/', isAccessTokenActive(),isDataValid(friendshipsConfig), validateOtherUser(), async (req, res, next) => {
    await friendsController.removeRelation(req, res, next);
});
