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

postReactionRouter.post('/',isAccessTokenActive(),isDataValid(postReactionConfig),  async (req, res, next) => {
  await postReactionController.add(req, res, next);
});

postReactionRouter.delete('/',isAccessTokenActive(),isDataValid(postReactionConfig), async (req, res, next) => {
  await postReactionController.deleteReaction(req, res, next);
});

commentReactionRouter.post('/', isAccessTokenActive(),isDataValid(commentReactionPostConfig) , async (req, res, next) => {
  await commentReactionController.createReaction(req, res, next);
});

commentReactionRouter.delete('/',isAccessTokenActive(),isDataValid(commentReactionDeleteConfig), async (req, res, next) => {

  await commentReactionController.deleteReaction(req, res, next);
});
