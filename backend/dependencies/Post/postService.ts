import type {TExecutor} from '../../database/helper/transactionRunner.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {IAccountService} from '../Account/types.js';
import type {IPostRepository, IPostService, Post, PostInsertDTO, PostRow, PostUpdateDTO} from './types.js';
import {isNumberCorrect} from "../../helpers/char.js";

export class PostService implements IPostService {
  constructor(
    private PostRepository: IPostRepository,
    private accountService: IAccountService,
  ) {
  }
  async findById(userId: number, id: number): Promise<PostRow | null> {
    const isIdentifiersValid = (isNumberCorrect(userId) && isNumberCorrect(id));
    if (!isIdentifiersValid) return null
    let existingPost = await this.PostRepository.findById(id, userId);
    if (!existingPost) return null
    return existingPost;
  }
  async findLatestPosts(userId: number): Promise<PostRow[] > {
    const isUserIdValid = isNumberCorrect(userId);
    if (!isUserIdValid) return []
    return await this.PostRepository.findAll(userId);
  }
  async getRelatedWithAuthor(userId: number, authorId: number, lastPostId: number | null): Promise<PostRow[] > {
    const isIdentifiersValid = (isNumberCorrect(userId) && isNumberCorrect(authorId));
    if (!isIdentifiersValid) return []
    return await this.PostRepository.getRelatedWithAuthor(userId, authorId, lastPostId)
  }
  async insertPost(dto: PostInsertDTO, executor?: TExecutor): Promise<Post | null> {
    const isAuthorIdValid = isNumberCorrect(dto.author_id);
    if (!isAuthorIdValid) return null
    const authorAccount = await this.accountService.findUserById(dto.author_id);
    if (!authorAccount) {
      return null
    }
    const newPostId: number = await this.PostRepository.insert(dto, executor);
    const isNewPostIdCorrect:boolean = isNumberCorrect(newPostId)
    if (!isNewPostIdCorrect) {
      return null
    }
    const newPost = await this.PostRepository.findById(newPostId, dto.author_id);
    return newPost ?? null;
  }
  async updatePost(userId: number, id: number, dto: PostUpdateDTO, executor?: TExecutor): Promise<boolean> {
    const isIdentifiersValid = (isNumberCorrect(userId) && isNumberCorrect(id))
    if (!isIdentifiersValid) return false
    const existingPost: PostRow | undefined = await this.PostRepository.findById(id, userId);
    if (!existingPost) return false
    if (userId !== existingPost.author_id) return false
    const result = await this.PostRepository.update(id, dto, executor);
    if (!result) {
      throw new ErrorHandler('Operation failed', 400);
    }
    return result;
  }
  async deletePost(userId: number, id: number, executor?: TExecutor): Promise<boolean> {
    const isIdentifiersValid = (isNumberCorrect(userId) && isNumberCorrect(id))
    if (!isIdentifiersValid) return false
    const existingPost: PostRow | undefined = await this.PostRepository.findById(id, userId);
    if (!existingPost) return false
    if (userId !== existingPost.author_id) return false
    const result = await this.PostRepository.delete(userId,id, executor);
    if (!result) {
      throw new ErrorHandler('Operation failed', 400);
    }
    return result;
  }
  async getMorePosts(userId: number, lastPostId: number | null): Promise<Post[]> {
    const isUserIdValid = isNumberCorrect(userId);
    if (!isUserIdValid) return []
    const posts = await this.PostRepository.getMorePosts(userId, lastPostId);
    if (!posts) {
      return []
    }
    return  posts;
  }
  async canUserInteract(postId:number,userId:number): Promise<boolean> {
    const isIdentifiersValid =  isNumberCorrect(postId) && isNumberCorrect(userId) ;
    if (!isIdentifiersValid) return false
    return await this.PostRepository.canInteract(postId, userId);
  }

}
