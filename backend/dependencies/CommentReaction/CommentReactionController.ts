import type {NextFunction, Request, Response} from 'express';
import type {CommentReactionService} from './CommentReactionService.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {ICurrentUser} from '../Account/types.js';
import type {CommentReactionInsertDTO} from './types.js';

export class CommentReactionController {
  constructor(
    private commentReactionService: CommentReactionService,
  ) { }
  async createReaction(req: Request, res: Response, next: NextFunction) {
    try {
      const reactionBody = req.body;
      const user: ICurrentUser | undefined = req.currentUser;
      if (!user) {
        throw new ErrorHandler('Unauthorised', 401);
      }
      const payload: CommentReactionInsertDTO = {
        author_id: user.id,
        comment_id: reactionBody.comment_id,
        post_id: reactionBody.post_id
      };
      const result = await this.commentReactionService.insertOrRemove(payload);
      if (!result) {
        throw new ErrorHandler('Failed to push reaction', 400);
      }
      res.status(201).json({success: true, data: result});
      return result;
    } catch (error) {
      console.error(error)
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
      const result = await this.commentReactionService.deleteUserReactionInComment(user.id, reactionBody.commentId);
      if (!result) {
        throw new ErrorHandler('Failed to delete reaction', 400)
      }
      res.status(201).json({success: true, data: result});
      return result;
    } catch (error) {
      next(error);
      return false;
    }
  }
}
