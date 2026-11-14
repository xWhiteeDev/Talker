import express from 'express';
import {isAccessTokenActive, isDataValid} from '../../middleware/middleware.js';
import {commmentsController} from '../../loader/dependencyLoader.js';
import type {ObjectRequirements} from '../../services/types.js';

export const commmentRouter = express.Router();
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
commmentRouter.post('/', isAccessTokenActive(),isDataValid(commentConfig), async (req, res, next) => {
    await commmentsController.insertComment(req, res, next);
});


commmentRouter.get('/:postId', isAccessTokenActive(), async (req, res, next) => {
    await commmentsController.findByPostId(req,res,next)
});
