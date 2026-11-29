import type {TExecutor} from '../../database/helper/transactionRunner.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {Post, IPostService} from '../Post/types.js';
import type {CommentInsertDTO, CommentRow, FoundComment, ICommentsRepository, ICommentsService, ShortCommentInfo, CommentResponse} from './types.js';

export class CommentsService implements ICommentsService {
  constructor(private CommentsRepository: ICommentsRepository, private PostService: IPostService) { }
  async findCommentsByPost(postId: number, userId: number): Promise<CommentRow[] | null> {
    const canInteract = await this.PostService.canUserInteract(postId, userId);
    if (!canInteract) return null;
    const result = await this.CommentsRepository.findByPost(postId, userId);
    if (!result) {
      return [];
    }
    return result;
  }
  async findUserCommentsByPostId(postId: number, userId: number): Promise<CommentRow[]> {
    const result = await this.CommentsRepository.findByPost(postId, userId);
    if (!result) {
      return [];
    }
    return result;
  }
  async findCommentByCommentId(userId: number, commentId: number): Promise<FoundComment | null> {
    const result = await this.CommentsRepository.findById(userId, commentId);
    if (!result) {
      return null;
    }
    const canInteract = await this.PostService.canUserInteract(result.post_id, userId);
    if (!canInteract) return null;
    return result;
  }
  async findCommentsForPostWithUser(postId: number, userId: number): Promise<ShortCommentInfo | null> {
    const canInteract = await this.PostService.canUserInteract(postId, userId);
    if (!canInteract) return null;
    const result = await this.CommentsRepository.findCommentsForPostWithUser(postId, userId);

    return result;
  }
  async findCommentsByParentId(parentId: number): Promise<CommentRow[]> {
    const result = await this.CommentsRepository.findByParentId(parentId);
    if (!result) {
      return [];
    }
    return result;
  }
  async findNextComments(postId: number, userId: number, lastViewedCommentId: number | null, supplyCount = 5): Promise<CommentRow[] | null> {
    const canInteract = await this.PostService.canUserInteract(postId, userId);
    if (!canInteract) {
      return null;
    }
    return this.CommentsRepository.findNext(postId, userId, lastViewedCommentId, supplyCount);
  }
  async insertComment(dto: CommentInsertDTO, executor?: TExecutor): Promise<CommentResponse | null> {
    const targetPost: Post | null = await this.PostService.findById(dto.user_id, dto.post_id);
    if (!targetPost) {
      throw new ErrorHandler('Failed to get post', 400);
    }
    const canInteract = await this.PostService.canUserInteract(dto.post_id, dto.user_id);
    if (!canInteract) {
      throw new ErrorHandler('No access', 403);
    }
    const createdCommentIdentifier: number = await this.CommentsRepository.insertDocument(dto, executor);
    if (createdCommentIdentifier == undefined) {
      throw new ErrorHandler('Failed to insert comment', 400);
    }
    const createdComment: FoundComment | null = await this.CommentsRepository.findById(dto.user_id, createdCommentIdentifier);
    const commentParentPostData: ShortCommentInfo | null = await this.findCommentsForPostWithUser(dto.post_id, dto.user_id);
    if (!createdComment || !commentParentPostData) return null;
    return {comment: createdComment, actualState: commentParentPostData};
  }
  async updateCommentContent(commentId: number, newContent: string, executor?: TExecutor): Promise<boolean> {
    const result = await this.CommentsRepository.updateContent(commentId, newContent, executor);
    //TODO: NOT COMPLETED
    if (!result) {
      return false;
    }
    return result;
  }
  async deleteComment(commentId: number, executor?: TExecutor): Promise<boolean> {
    const result = await this.CommentsRepository.deleteDocument(commentId, executor);
    //TODO: NOT COMPLETED

    if (!result) {
      return false;
    }
    return result;
  }
  async isCommentChildOf(postId: number, commentId: number): Promise<boolean> {
    const result: boolean = await this.CommentsRepository.isChildOf(postId, commentId);
    return result;
  }
}
