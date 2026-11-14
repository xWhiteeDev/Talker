import type {Request, Response, NextFunction} from 'express';
import type {CommentBody, CommentInsertDTO, ICommentsController, ICommentsService} from './types.js';
import type {CurrentUser} from '../Account/types.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';

const DEFAULT_SUPPLY_COUNT = 5;
const MAX_SUPPLY_COUNT = 20;

export class CommentsController implements ICommentsController {
  constructor(
    private CommentsService: ICommentsService,
  ) { }

  async insertComment(req: Request, res: Response, next: NextFunction): Promise<boolean> {
    try {
      const data: CommentBody | undefined = req.body;
      const user: CurrentUser | undefined = req.currentUser;
      if (!data || !user) {
        throw new ErrorHandler('Invalid data', 400);
      }
      const payload: CommentInsertDTO = {
        post_id: data.post_id,
        user_id: user.id,
        parent_id: data.parent_id,
        content: data.content,
      };
      const result = await this.CommentsService.insertComment(payload);
      console.log(JSON.stringify(result));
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
      const user: CurrentUser | undefined = req.currentUser;
      if (!user) {
        throw new ErrorHandler('User not assigned', 403);
      }
      const postId = req.params['postId'];
      if (!postId) {
        throw new ErrorHandler('Comment id missing', 400); //TODO: Move it
      }
      const rawCursor = req.query['last_viewed_comment_id'];
      const cursor = rawCursor === undefined || rawCursor === '' ? null : Number(rawCursor);
      const requested = req.query['supply_count'] === undefined ? DEFAULT_SUPPLY_COUNT : Number(req.query['supply_count']);
      if ((cursor !== null && !Number.isInteger(cursor)) || !Number.isInteger(requested) || requested < 1) {
        throw new ErrorHandler('Invalid pagination params', 400);
      }
      const supplyCount = Math.min(requested, MAX_SUPPLY_COUNT);
      const comments = await this.CommentsService.findNextComments(+postId, user.id, cursor, supplyCount);
      if (!comments) {
        throw new ErrorHandler('Failed to find comment', 400);
      }
      const last = comments[comments.length - 1];
      const next_cursor = comments.length === supplyCount && last ? last.id : null;
      res.status(200).json({success: true, data: {comments, next_cursor}});
      return true;
    } catch (error) {
      next(error);
      return false;
    }
  }

}
