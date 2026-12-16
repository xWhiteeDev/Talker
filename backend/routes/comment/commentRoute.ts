import express from 'express';
import {isAccessTokenActive, isDataValid} from '../../middleware/middleware.js';
import {commentsController} from '../../loader/dependencyLoader.js';
import type {ObjectRequirements} from '../../services/types.js';

export const commentRouter = express.Router();
const commentConfig:ObjectRequirements = {
    post_id: {
        type:'number',
        requirements:{
            canBeNull:false,
        }
    },
    parent_id: {
        type:'number',
        requirements:{
            canBeNull:true
        }
    },
    content: {
        type:'string',
        requirements:{
            canBeNull:false,
            minLength:1,
            maxLength:100
        }
    }

}
commentRouter.post('/', isAccessTokenActive(),isDataValid(commentConfig), async (req, res, next) => {
    await commentsController.insertComment(req, res, next);
});


commentRouter.get('/:postId', isAccessTokenActive(), async (req, res, next) => {
    await commentsController.findByPostId(req,res,next)
});
