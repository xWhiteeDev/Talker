import type {RowDataPacket} from 'mysql2';
import type {TExecutor} from '../../database/helper/transactionRunner.js';

export interface IPostRepository {
  findById(id: number, userId: number): Promise<PostRow | undefined>;
  getRelatedWithAuthor(userId: number, targetId: number, lastPostId: number | null): Promise<PostRow[] | null>;
  insert(dto: PostInsertDTO, executor?: TExecutor): Promise<number>;
  update(id: number, dto: PostUpdateDTO, executor?: TExecutor): Promise<boolean>;
  delete(id: number, executor?: TExecutor): Promise<boolean>;
  findAll(userId: number): Promise<PostRow[] | null>;
  getMorePosts(userId: number, lastPostId: number | null): Promise<PostRow[] | null>;
  canInteract(postId: number, userId: number): Promise<boolean>;
}
export interface IPostService {
  findById(userId: number, id: number): Promise<PostRow | null>;
  getRelatedWithAuthor(userId: number, targetId: number, lastPostId: number | null): Promise<PostRow[] | null>;
  insertPost(dto: PostInsertDTO, currentUserId: number, executor?: TExecutor): Promise<Post>;
  updatePost(userId: number, id: number, dto: PostUpdateDTO, executor?: TExecutor): Promise<boolean>;
  deletePost(userId: number, id: number, executor?: TExecutor): Promise<boolean>;
  findLatestPosts(userId: number): Promise<PostRow[] | null>;
  getMorePosts(userId: number, lastPostId: number | null): Promise<Post[] | null>;
  canUserInteract(postId: number, userId: number): Promise<boolean>;
}


export interface Post {
  id: number;
  created_at: string;
  author_id: number;
  text: string;
  topic: string | null;
  visible_for: TPostVisibility;
  full_name: string;
  user_reaction: number | boolean | null;
  user_comment: number | boolean | null;
  user_saved: number | boolean | null;
  reaction_count: number;
  comments_count: number;
  photo: string | null;
  video: string | null;
  file: string | null;
  gif: string | null;
  tagged_users: number[] | null;
  pinned_place: string | null;
  related_user: number;
}
export interface PostRow extends Post, RowDataPacket { }

export type PostInsertDTO = {
  author_id: number;
  text: string;
  topic?: string | null;
  visible_for: TPostVisibility;
  photo?: string[];
  video?: string[];
  file?: string[];
  gif?: string[];
  tagged_users?: number[];
  pinned_place?: string;
  related_user?: number;

};
export interface PostUpdateDTO extends Partial<Omit<PostInsertDTO, 'author_id'>> {
}

type TPostVisibility = 'public' | 'friends' | 'private';
