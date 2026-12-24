import express from 'express';
import {isAccessTokenActive, isDataValid, isParamsValid, isQueryDataValid} from '../../middleware/middleware.js';
import {postController} from '../../loader/dependencyLoader.js';
import {configDotenv} from 'dotenv';
import {
  pinPostConfig,
  postConfig,
  specifiedPostRequestConfig,
  unpinPostConfig
} from "../../middleware/middlewareConfigs/post.config.js";

configDotenv();

export const postRouter = express.Router();


postRouter.post('/', isDataValid(postConfig), isAccessTokenActive(), async (req, res, next) => {
  await postController.insertNewPost(req, res, next);
});

postRouter.get('/', isAccessTokenActive(), async (req, res, next) => {
  await postController.fetchPosts(req, res, next);
});
postRouter.get('/:id', isParamsValid(specifiedPostRequestConfig) ,isAccessTokenActive(), async (req, res, next) => {
  await postController.getSpecifiedPost(req, res, next);
});

postRouter.post('/pin', isDataValid(pinPostConfig) ,isAccessTokenActive(), async (req, res, next) => {
  await postController.pinPost(req, res, next);
});

postRouter.delete('/unpin/:pin_id', isQueryDataValid(unpinPostConfig) ,isAccessTokenActive(), async (req, res, next) => {
  await postController.unpinPost(req, res, next);
});
