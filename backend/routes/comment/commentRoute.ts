import express from 'express';
import {isAccessTokenActive, isDataValid, isParamsValid} from '../../middleware/middleware.js';
import {commentsController} from '../../loader/dependencyLoader.js';
import {commentConfig, commentFindByPostIdConfig} from "../../middleware/middlewareConfigs/comment.config.js";

export const commentRouter = express.Router();

commentRouter.post('/', isDataValid(commentConfig),isAccessTokenActive(), async (req, res, next) => {
    await commentsController.insertComment(req, res, next);
});


commentRouter.get('/:postId', isParamsValid(commentFindByPostIdConfig),isAccessTokenActive(), async (req, res, next) => {
    await commentsController.findByPostId(req,res,next)
});
