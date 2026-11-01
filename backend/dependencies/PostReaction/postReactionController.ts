import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {ICurrentUser} from '../Account/types.js';
import type {IPostService} from '../Post/types.js';
import type {IPostReactionsService, PostReactionInsertDTO} from './types.js';
import type {Request, Response, NextFunction} from 'express';

export class PostReactionController {
  constructor(
    private postReactionService: IPostReactionsService,
    private postService: IPostService,
  ) { }
  async add(req: Request, res: Response, next: NextFunction) {
    try {
      const reactionBody = req.body;
      const user: ICurrentUser | undefined = req.currentUser;
      if (!user) {
        throw new ErrorHandler('Unauthorized', 401);
      }
      const payload: PostReactionInsertDTO = {
        authorId: user.id,
        postId: reactionBody.postId,
      };
      const canSeeThisPost = await this.postService.findById(user.id, reactionBody.postId);
      if (!canSeeThisPost) {
        throw new ErrorHandler('Access denied', 403);
      }
      const result = await this.postReactionService.insertOrRemove(payload);
      if (!result) {
        throw new ErrorHandler('Failed to push reaction', 400);
      }
      res.status(201).json({success: true, data: result});
      return result;
    } catch (error) {
      console.error(error);
      next(error);
      return false;
    }
  }
  async deleteReaction(req: Request, res: Response, next: NextFunction) {
    const reactionBody = req.body.data;
    const user: ICurrentUser | undefined = req.currentUser;
    if (!user) {
      throw new ErrorHandler('Unauthorised', 401);
    }
    try {
      const result = await this.postReactionService.deleteUserReactionInPost(user.id, reactionBody.postId);
      if (!result) {
        throw new ErrorHandler('Failed to delete reaction', 400);
      }
      res.status(201).json({success: true, data: result});
      return result;
    } catch (error) {
      console.error(error);
      next(error);
      return false;
    }
  }
}
