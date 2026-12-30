import type {TExecutor} from '../../database/helper/transactionRunner.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {IAccountService} from '../Account/types.js';
import type {IPostRepository, IPostService, Post, PostInsertDTO, PostRow, PostUpdateDTO} from './types.js';
import {isNumberCorrect} from "../../helpers/char.js";
import type {IFriendshipService} from "../Friendship/types.js";

export class PostService implements IPostService {
  constructor(
    private postRepository: IPostRepository,
    private accountService: IAccountService,
    private friendshipsService:IFriendshipService
  ) {
  }
  async findById(userId: number, id: number): Promise<PostRow | null> {
    const isIdentifiersValid = (isNumberCorrect(userId) && isNumberCorrect(id));
    if (!isIdentifiersValid) throw new ErrorHandler('Bad request', 400)
    let existingPost = await this.postRepository.findById(id, userId);
    if (!existingPost) throw new ErrorHandler('Not found', 404)
    return existingPost;
  }

  async getRelatedWithAuthor(userId: number, authorId: number, lastPostId: number | null): Promise<PostRow[] > {
    const isIdentifiersValid = (isNumberCorrect(userId) && isNumberCorrect(authorId));
    if (!isIdentifiersValid) return []
    return await this.postRepository.getRelatedWithAuthor(userId, authorId, lastPostId)
  }
  async insertPost(dto: PostInsertDTO, executor?: TExecutor): Promise<Post | null> {
    const isAuthorIdValid = isNumberCorrect(dto.author_id);
    if (!isAuthorIdValid) throw new ErrorHandler('Bad request', 400)
    const authorAccount = await this.accountService.findUserById(dto.author_id);
    if (!authorAccount) {
     throw new ErrorHandler('Not found', 404)
    }
    if (dto.related_user) {
      const canUserInteractWith = await this.friendshipsService.findRelationBetween(dto.author_id,dto.related_user, 'accepted');
      if (!canUserInteractWith) throw new ErrorHandler('Cannot interact', 403)
    }
    const newPostId: number = await this.postRepository.insert(dto, executor);
    const isNewPostIdCorrect:boolean = isNumberCorrect(newPostId)
    if (!isNewPostIdCorrect) {
      throw new ErrorHandler('Post not found', 404)
    }
    const newPost = await this.postRepository.findById(newPostId, dto.author_id);
    return newPost ?? null;
  }
  async updatePost(userId: number, id: number, dto: PostUpdateDTO, executor?: TExecutor): Promise<boolean> {
    const isIdentifiersValid = (isNumberCorrect(userId) && isNumberCorrect(id))
    if (!isIdentifiersValid) throw new ErrorHandler('Bad request', 400)

    const existingPost: PostRow | undefined = await this.postRepository.findById(id, userId);

    if (!existingPost) throw new ErrorHandler('Not found', 404)
    if (userId !== existingPost.author_id) throw new ErrorHandler('Access restricted', 403)

    const result = await this.postRepository.update(id, dto, executor);
    if (!result) throw new ErrorHandler('Operation failed', 400);

    return result;
  }
  async deletePost(userId: number, id: number, executor?: TExecutor): Promise<boolean> {
    const isIdentifiersValid = (isNumberCorrect(userId) && isNumberCorrect(id))
    if (!isIdentifiersValid) throw new ErrorHandler('Bad request', 400)

    const existingPost: PostRow | undefined = await this.postRepository.findById(id, userId);
    if (!existingPost) throw new ErrorHandler('Not  found', 404)

    if (userId !== existingPost.author_id) throw new ErrorHandler('Access restricted', 403)
    const result = await this.postRepository.delete(userId,id, executor);

    if (!result) throw new ErrorHandler('Operation failed', 400);

    return result;
  }
  async getMorePosts(userId: number, lastPostId: number | null): Promise<Post[]> {
    const isUserIdValid = isNumberCorrect(userId);
    if (!isUserIdValid) throw new ErrorHandler('Bad request', 400)
    const posts = await this.postRepository.getMorePosts(userId, lastPostId);
    if (!posts) {
      return []
    }
    return  posts;
  }
  async canUserInteract(postId:number,userId:number): Promise<boolean> {
    const isIdentifiersValid =  isNumberCorrect(postId) && isNumberCorrect(userId) ;
    if (!isIdentifiersValid) throw new ErrorHandler('Bad request', 400)
    return await this.postRepository.canInteract(postId, userId);
  }

}
