import express from 'express';
import {isAccessTokenActive, isDataValid} from '../../middleware/middleware.js';
import {postController} from '../../loader/dependencyLoader.js';
import type {ObjectRequirements} from '../../services/types.js';
import {configDotenv} from 'dotenv';

configDotenv();

export const postRouter = express.Router();

const config: ObjectRequirements = {
  text: {
    type: 'string',
    requirements: {
      trimmed: true,
      minLength: Number(process.env['POSTS_CONTENT_MIN_LENGTH'] ?? 1),
      maxLength: Number(process.env['POSTS_CONTENT_MAX_LENGTH'] ?? 300),
    },
  },
  topic: {
    type: 'string',
    requirements: {
      trimmed: true,
      canBeNull:true,
      minLength: Number(process.env['POSTS_TOPIC_MIN_LENGTH'] ?? 1),
      maxLength: Number(process.env['POSTS_TOPIC_MAX_LENGTH'] ?? 300),
    }
  },
  visible_for: {
    type: 'string',
    requirements: {
      minLength: 5,
      maxLength: 8,
      expectedValues: ['public', 'private', 'friends']
    },
  },
};

postRouter.post('/', isDataValid(config), isAccessTokenActive(), async (req, res, next) => {
  await postController.insertNewPost(req, res, next);
});

postRouter.get('/', isAccessTokenActive(), async (req, res, next) => {
  await postController.fetchPosts(req, res, next);
});
postRouter.get('/:id', isAccessTokenActive(), async (req, res, next) => {
  await postController.getSpecifiedPost(req, res, next);
});
