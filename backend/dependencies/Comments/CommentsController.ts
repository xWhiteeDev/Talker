import type {Request, Response, NextFunction} from 'express';
import type {CommentBody, CommentInsertDTO, ICommentsController, ICommentsService} from './types.js';
import type {ICurrentUser} from '../Account/types.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';

export class CommentsController implements ICommentsController {
  constructor(
    private CommentsService: ICommentsService,
  ) { }

  async insertComment(req: Request, res: Response, next: NextFunction): Promise<boolean> {
    try {
      const data: CommentBody | undefined = req.body;
      const user: ICurrentUser | undefined = req.currentUser;

      if (!data || !user) {
        throw new ErrorHandler('Invalid data', 400);
      }

      const payload: CommentInsertDTO = {
        post_id: data.postId,
        user_id: user.id,
        parent_id: data.parentId,
        content: data.content,
      };
      const result = await this.CommentsService.insertComment(payload);
      if (!result) {
        throw new ErrorHandler('Failed to insert comment', 400);
      }
      res.status(201).json({success: true, data: result});
      return true;
    } catch (error) {
      console.error(error);
      next(error);
      return false;
    }
  }
  async findByPostId(req: Request, res: Response, next: NextFunction) {
    try {
      const user: ICurrentUser | undefined = req.currentUser;
      if (!user) {
        throw new ErrorHandler('User not assigned', 403);
      }
      const postId = req.params['postId'];
      const lastViewedCommentId = req.query['lastViewedCommentId'];
      const supplyCount = req.query['supplyCount'];
      
      if (!postId) {
        throw new ErrorHandler('Comment id missing', 400); //TODO: Move it
      }
      const result = (lastViewedCommentId && supplyCount) ? await this.CommentsService.findNextPostComments(+postId, user.id, +lastViewedCommentId, +supplyCount) : await this.CommentsService.findCommentsByPost(+postId, user.id);
      if (!result) {
        throw new ErrorHandler('Failed to find comment', 400);
      }
      res.status(201).json({success: true, data: result});
      return true;
    } catch (error) {
      next(error);
      return false;
    }
  }

}
