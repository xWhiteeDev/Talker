import type {RowDataPacket} from 'mysql2';
import type {TExecutor} from '../../database/helper/transactionRunner.js';

export interface IPostRepository {
  findById(id: number, userId: number): Promise<PostRow | undefined>;
  findByAuthor(userId: number, targetId: number): Promise<PostRow[] | null>;
  insert(dto: PostInsertDTO, executor?: TExecutor): Promise<number>;
  update(id: number, dto: PostUpdateDTO, executor?: TExecutor): Promise<boolean>;
  delete(id: number, executor?: TExecutor): Promise<boolean>;
  findAll(userId: number): Promise<PostRow[] | null>;
  getMorePosts(userId: number, lastPostId: number): Promise<PostRow[] | null>;
  canInteract(postId: number, userId: number): Promise<boolean>;
}
export interface IPostService {
  findById(userId: number, id: number): Promise<PostRow | null>;
  findByAuthor(userId: number, authorId: number): Promise<PostRow[] | null>;
  insertPost(dto: PostInsertDTO, currentUserId: number, executor?: TExecutor): Promise<IPost>;
  updatePost(userId: number, id: number, dto: PostUpdateDTO, executor?: TExecutor): Promise<boolean>;
  deletePost(userId: number, id: number, executor?: TExecutor): Promise<boolean>;
  findLatestPosts(userId: number): Promise<PostRow[] | null>;
  getMorePosts(userId: number, lastPostId: number): Promise<IPost[] | null>;
  canUserInteract(postId: number, userId: number): Promise<boolean>;
}

export interface PostRow extends RowDataPacket {
  id: number;
  created_at: string;
  author_id: number;
  text: string;
  topic: string;

  visible_for: TPostVisibility;
  fullName: string;
  reactions: number;
  isUserReacted: boolean;
  commentsCount: number;
  photo: string | null;
  video: string | null;
  file: string | null;
  gif: string | null;
  tagged_users: string[] | null;
  pinned_place: string | null;
}

export interface IPost {
  id: number;
  created_at: string;
  author_id: number;
  text: string;
  topic: string;

  visible_for: TPostVisibility;
  fullName: string;
  reactions: number;
  isUserReacted: boolean;
  commentsCount: number;
  photo: string | null;
  video: string | null;
  file: string | null;
  gif: string | null;
  tagged_users: string[] | null;
  pinned_place: string | null;
}

export type PostInsertDTO = {
  authorId: number;
  text: string;
  topic: string;
  visible_for: TPostVisibility;
  photo?: string[];
  video?: string[];
  file?: string[];
  gif?: string[];
  tagged_users?: number[];
  pinned_place?: string;
};
export interface PostUpdateDTO extends Omit<PostInsertDTO, 'author' | 'authorId'> {
}

type TPostVisibility = 'public' | 'friends' | 'private';
