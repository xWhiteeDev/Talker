import type {TExecutor} from '../../database/helper/transactionRunner.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {IPost, IPostService} from '../Post/types.js';
import type {CommentInsertDTO, CommentRow, IFoundComment, IComment, ICommentsRepository, ICommentsService} from './types.js';

export class CommentsService implements ICommentsService {
  constructor(private CommentsRepository: ICommentsRepository, private PostService: IPostService) { }
  async findCommentsByPost(postId: number, userId: number): Promise<CommentRow[]> {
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
  async findNextPostComments(postId: number, userId: number, lastViewedCommentId: number, supplyCount = 10): Promise<IComment[] | null> {
    const result = await this.CommentsRepository.findNext(postId, userId, lastViewedCommentId, supplyCount);
    if (result.length === 0) return null;
    return result;
  }
  async findCommentByCommentId(userId: number, commentId: number): Promise<IFoundComment | null> {
    const result = await this.CommentsRepository.findById(userId, commentId);
    if (!result) {
      return null;
    }
    return result;
  }
  async findCommentsByParentId(parentId: number): Promise<CommentRow[]> {
    const result = await this.CommentsRepository.findByParentId(parentId);
    if (!result) {
      return [];
    }
    return result;
  }
  async insertComment(dto: CommentInsertDTO, executor?: TExecutor): Promise<IFoundComment | null> {
    const targetPost: IPost | null = await this.PostService.findById(dto.user_id, dto.post_id);
    if (!targetPost) {
      throw new ErrorHandler('Failed to get post', 400);
    }
    const createdCommentIdentifier: number = await this.CommentsRepository.insertDocument(dto, executor);
    if (createdCommentIdentifier == undefined) {
      throw new ErrorHandler('Failed to insert comment', 400);
    }
    const createdComment: IFoundComment | null = await this.CommentsRepository.findById(dto.user_id, createdCommentIdentifier);
    return createdComment;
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
