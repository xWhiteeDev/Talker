import type {TExecutor} from '../../database/helper/transactionRunner.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {ModifiedReactionState, IPostReactionRepository, IPostReactionsService, PostReactionInsertDTO, PostReactionRow} from './types.js';

export class PostReactionService implements IPostReactionsService {
  constructor(private PostReactionRepository: IPostReactionRepository) { }
  async findPostReactions(postId: number): Promise<PostReactionRow[]> {
    const result = await this.PostReactionRepository.findByPostId(postId);
    if (result.length === 0) {
      throw new ErrorHandler('Field not found', 400);
    }
    return result;
  }
  async findAllUserReactions(userId: number): Promise<PostReactionRow[]> {
    const result = await this.PostReactionRepository.findByAuthor(userId);
    if (result.length === 0) {
      throw new ErrorHandler('Field not found', 400);
    }
    return result;
  }
  async findUserReactionInPost(userId: number, postId: number): Promise<PostReactionRow | undefined> {
    const result = await this.PostReactionRepository.findByAuthorInPost(userId, postId);
    if (!result) {
      throw new ErrorHandler('Field not found', 400);
    }
    return result;
  }
  async insertOrRemove(dto: PostReactionInsertDTO, executor?: TExecutor): Promise<ModifiedReactionState> {
    const existingReaction = await this.PostReactionRepository.findByAuthorInPost(dto.author_id, dto.post_id);
    if (existingReaction) {
      await this.PostReactionRepository.delete(dto.author_id, dto.post_id);
      const currentReactionCount = await this.PostReactionRepository.findByPostId(dto.post_id);
      return {is_reacting: false, reaction_count: currentReactionCount.length};
    }
    const result = await this.PostReactionRepository.insert(dto, executor);
    if (!result) {
      throw new ErrorHandler('Operation failed', 400);
    }
    const currentReactionCount = await this.PostReactionRepository.findByPostId(dto.post_id);
    return {is_reacting: true, reaction_count: currentReactionCount.length};
  }
  async deleteUserReactionInPost(userId: number, postId: number, executor?: TExecutor): Promise<boolean> {
    const existingResult = await this.PostReactionRepository.findByAuthorInPost(userId, postId);
    if (!existingResult) {
      throw new ErrorHandler('Field not found', 400);
    }
    const result = await this.PostReactionRepository.delete(userId, postId, executor);
    if (!result) {
      throw new ErrorHandler('Operation failed', 400);
    }
    return result;
  }
}
