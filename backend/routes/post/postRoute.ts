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


postRouter.post('/', isAccessTokenActive(),isDataValid(postConfig),  async (req, res, next) => {
  await postController.insertNewPost(req, res, next);
});

postRouter.get('/', isAccessTokenActive(), async (req, res, next) => {
  await postController.fetchPosts(req, res, next);
});
postRouter.get('/:id', isAccessTokenActive(),isParamsValid(specifiedPostRequestConfig), async (req, res, next) => {
  await postController.getSpecifiedPost(req, res, next);
});

postRouter.post('/pin', isAccessTokenActive(),isDataValid(pinPostConfig) , async (req, res, next) => {
  await postController.pinPost(req, res, next);
});

postRouter.delete('/unpin/:pin_id', isAccessTokenActive(),isQueryDataValid(unpinPostConfig), async (req, res, next) => {
  await postController.unpinPost(req, res, next);
});
