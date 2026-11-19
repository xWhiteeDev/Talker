import express from 'express';
import {validateOtherUser} from '../../dependencies/Friendship/friendshipMiddleware.js';
import {friendsController} from '../../loader/dependencyLoader.js';
import {isAccessTokenActive} from '../../middleware/middleware.js';

export const friendsRouter = express.Router();


friendsRouter.post('/', isAccessTokenActive(), validateOtherUser(), async (req, res, next) => {
    await friendsController.setRelation(req, res, next);
});

friendsRouter.patch('/', isAccessTokenActive(), validateOtherUser(), async (req, res, next) => {
    await friendsController.acceptRelation(req, res, next);
});
friendsRouter.delete('/', isAccessTokenActive(), validateOtherUser(), async (req, res, next) => {
    await friendsController.removeRelation(req, res, next);
});
