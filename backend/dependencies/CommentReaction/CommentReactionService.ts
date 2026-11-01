import type {TExecutor} from '../../database/helper/transactionRunner.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {IModifiedReactionState} from '../PostReaction/types.js';
import type {CommentReactionRepository} from './CommentReactionRepository.js';
import type {CommentReactionInsertDTO, CommentReactionRow, ICommentReactionsService} from './types.js';

export class CommentReactionService implements ICommentReactionsService {
  constructor(private CommentReactionRepository: CommentReactionRepository) { }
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
  async updateReactionType(reactionId: number, newType: string, executor?: TExecutor): Promise<boolean> {
    const existingResult = await this.CommentReactionRepository.findById(reactionId);
    if (!existingResult) {
      throw new ErrorHandler('Field not found', 400);
    }
    const result = await this.CommentReactionRepository.updateType(reactionId, newType, executor);
    if (!result) {
      throw new ErrorHandler('Operation failed', 400);
    }
    return result;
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
