import type {TExecutor} from '../../database/helper/transactionRunner.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {ICommentsService} from '../Comments/types.js';
import type {IPost, IPostService} from '../Post/types.js';
import type {IModifiedReactionState} from '../PostReaction/types.js';
import type {CommentReactionRepository} from './CommentReactionRepository.js';
import type {CommentReactionInsertDTO, CommentReactionRow, ICommentReactionsService} from './types.js';

export class CommentReactionService implements ICommentReactionsService {
  constructor(private CommentReactionRepository: CommentReactionRepository, private PostService: IPostService, private CommentsService: ICommentsService) { }
  async findCommentReactions(commentId: number): Promise<CommentReactionRow[]> {
    const result = await this.CommentReactionRepository.findByCommentId(commentId);
    if (result.length === 0) {
      throw new ErrorHandler('Field not found', 400);
    }
    return result;
  }
  async findCommentReactionsByType(commentId: number, type: string): Promise<CommentReactionRow[]> {
    const result = await this.CommentReactionRepository.findByType(type, commentId);
    if (result.length === 0) {
      throw new ErrorHandler('Field not found', 400);
    }
    return result;
  }
  async findAllUserReactions(userId: number): Promise<CommentReactionRow[]> {
    const result = await this.CommentReactionRepository.findByAuthor(userId);
    if (result.length === 0) {
      throw new ErrorHandler('Field not found', 400);
    }
    return result;
  }
  async findUserReactionInComment(userId: number, commentId: number): Promise<CommentReactionRow | undefined> {
    const result = await this.CommentReactionRepository.findByAuthorInComment(userId, commentId);
    if (!result) {
      throw new ErrorHandler('Field not found', 400);
    }
    return result;
  }
  async insertOrRemove(dto: CommentReactionInsertDTO, executor?: TExecutor): Promise<IModifiedReactionState> {
    const canUserInteractWithParentPost: boolean = await this.PostService.canUserInteract(dto.post_id, dto.author_id);
    if (!canUserInteractWithParentPost) {
      throw new ErrorHandler('Forbidden', 403);
    }
    const isCommentChildOfPost = await this.CommentsService.isCommentChildOf(dto.post_id, dto.comment_id);
    if (!isCommentChildOfPost) {
      throw new ErrorHandler('Not exist', 400);

    }
    const existingReaction = await this.CommentReactionRepository.findByAuthorInComment(dto.author_id, dto.comment_id);
    if (existingReaction) {
      await this.CommentReactionRepository.delete(dto.author_id, dto.comment_id);
      const currentReactionCount = await this.CommentReactionRepository.findByCommentId(dto.comment_id);
      return {isReacting: false, reactionCount: currentReactionCount.length};
    }
    const result = await this.CommentReactionRepository.insert(dto, executor);
    if (!result) {
      throw new ErrorHandler('Operation failed', 400);
    }
    const currentReactionCount = await this.CommentReactionRepository.findByCommentId(dto.comment_id);
    return {isReacting: true, reactionCount: currentReactionCount.length};
  }
  async deleteUserReactionInComment(userId: number, commentId: number, executor?: TExecutor): Promise<boolean> {
    const existingResult = await this.CommentReactionRepository.findByAuthorInComment(userId, commentId);
    if (!existingResult) {
      throw new ErrorHandler('Field not found', 400);
    }
    const result = await this.CommentReactionRepository.delete(userId, commentId, executor);
    if (!result) {
      throw new ErrorHandler('Operation failed', 400);
    }
    return result;
  }
}
