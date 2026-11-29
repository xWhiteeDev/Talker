import type {TExecutor} from '../../database/helper/transactionRunner.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {IAccountService} from '../Account/types.js';
import type {PostRow, PostInsertDTO, PostUpdateDTO, IPostService, IPostRepository, Post} from './types.js';

export class PostService implements IPostService {
  constructor(
    private PostRepository: IPostRepository,
    private accountService: IAccountService,
  ) {
  }
  async findById(userId: number, id: number): Promise<PostRow | null> {
    let existingPost = await this.PostRepository.findById(id, userId);
    if (!existingPost) throw new ErrorHandler('Post does not exist', 404);
    return existingPost;
  }
  async findLatestPosts(userId: number): Promise<PostRow[] | null> {
    const postsToFeed = await this.PostRepository.findAll(userId);
    if (postsToFeed == null) {
      return null;
    }
    return postsToFeed;
  }
  async getRelatedWithAuthor(userId: number, authorId: number, lastPostId: number | null): Promise<PostRow[] | null> {
    const existingPosts = await this.PostRepository.getRelatedWithAuthor(userId, authorId,lastPostId);
    return existingPosts
  }
  async insertPost(dto: PostInsertDTO, currentUserId: number, executor?: TExecutor): Promise<Post> {
    const authorAccount = await this.accountService.findUserById(dto.author_id);
    if (!authorAccount) {
      throw new ErrorHandler('User not exist', 400);
    }
    const newPostId: number = await this.PostRepository.insert(dto, executor);
    if (isNaN(newPostId)) {
      throw new ErrorHandler('Operation failed', 400);
    }
    const newPost = await this.PostRepository.findById(newPostId, currentUserId);
    if (!newPost) {
      throw new ErrorHandler('Cannot get post', 400);
    }
    return newPost;
  }
  async updatePost(userId: number, id: number, dto: PostUpdateDTO, executor?: TExecutor): Promise<boolean> {
    const existingPost: PostRow | undefined = await this.PostRepository.findById(id, userId);
    if (!existingPost) throw new ErrorHandler('Post does not exist', 404);
    if (userId !== existingPost.author_id) throw new ErrorHandler('Access denied', 403);
    const result = await this.PostRepository.update(id, dto, executor);
    if (!result) {
      throw new ErrorHandler('Operation failed', 400);
    }
    return result;
  }
  async deletePost(userId: number, id: number, executor?: TExecutor): Promise<boolean> {
    const existingPost: PostRow | undefined = await this.PostRepository.findById(id, userId);
    if (!existingPost) throw new ErrorHandler('Post does not exist', 404);
    if (userId !== existingPost.author_id) throw new ErrorHandler('Access denied', 403);
    const result = await this.PostRepository.delete(id, executor);
    if (!result) {
      throw new ErrorHandler('Operation failed', 400);
    }
    return result;
  }
  async getMorePosts(userId: number, lastPostId: number | null): Promise<Post[] | null> {
    const result = await this.PostRepository.getMorePosts(userId, lastPostId);
    if (!result) {
      throw new ErrorHandler('Failed to get new posts', 400);
    }
    return result;
  }
  async canUserInteract(postId: number, userId: number): Promise<boolean> {
    const result = await this.PostRepository.canInteract(postId, userId);
    return result;
  }
}
