import type {TExecutor} from '../../database/helper/transactionRunner.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {
  IPostReactionRepository,
  IPostReactionsService,
  ModifiedReactionState,
  PostReactionInsertDTO,
  PostReactionRow
} from './types.js';
import type {IPostService} from "../Post/types.js";
import {isNumberCorrect} from "../../helpers/char.js";

export class PostReactionService implements IPostReactionsService {
  constructor(private PostReactionRepository: IPostReactionRepository, private postService:IPostService) { }
  async findPostReactions(postId: number): Promise<PostReactionRow[]> {
    const isPostIdValid = isNumberCorrect(postId)
    if (!isPostIdValid) return  []
    return await this.PostReactionRepository.findByPostId(postId);
  }
  async findAllUserReactions(userId: number): Promise<PostReactionRow[]> {
    const isUserIdValid = isNumberCorrect(userId)
    if (!isUserIdValid) return []
    return await this.PostReactionRepository.findByAuthor(userId);
  }
  async findUserReactionInPost(userId: number, postId: number): Promise<PostReactionRow | undefined> {
    const isIdentifiersValid:boolean = (isNumberCorrect(userId) && isNumberCorrect(postId))
    if (!isIdentifiersValid) return undefined
    return await this.PostReactionRepository.findByAuthorInPost(userId, postId);
  }
  async insertOrRemove(dto: PostReactionInsertDTO, executor?: TExecutor): Promise<ModifiedReactionState | undefined> {
    const canSeeThisPost = await this.postService.findById(dto.author_id, dto.post_id);
    if (!canSeeThisPost) return undefined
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
    const isIdentifiersValid:boolean = (isNumberCorrect(userId) && isNumberCorrect(postId))
    if (!isIdentifiersValid) return false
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
