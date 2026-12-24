import express from 'express';
import {isAccessTokenActive, isDataValid} from '../../middleware/middleware.js';
import {commentReactionController, postReactionController} from '../../loader/dependencyLoader.js';
import {postReactionConfig} from "../../middleware/middlewareConfigs/postReaction.config.js";
import {
  commentReactionDeleteConfig,
  commentReactionPostConfig
} from "../../middleware/middlewareConfigs/commentReaction.config.js";

export const postReactionRouter = express.Router();
export const commentReactionRouter = express.Router();

postReactionRouter.post('/',isDataValid(postReactionConfig), isAccessTokenActive(), async (req, res, next) => {
  await postReactionController.add(req, res, next);
});

postReactionRouter.delete('/',isDataValid(postReactionConfig), isAccessTokenActive(), async (req, res, next) => {
  await postReactionController.deleteReaction(req, res, next);
});

commentReactionRouter.post('/', isDataValid(commentReactionPostConfig) ,isAccessTokenActive(), async (req, res, next) => {
  await commentReactionController.createReaction(req, res, next);
});

commentReactionRouter.delete('/',isDataValid(commentReactionDeleteConfig), isAccessTokenActive(), async (req, res, next) => {

  await commentReactionController.deleteReaction(req, res, next);
});
