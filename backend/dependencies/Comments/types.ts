import type {RowDataPacket} from 'mysql2';
import type {Request, Response, NextFunction} from 'express';
import type {TExecutor} from '../../database/helper/transactionRunner.js';

export interface ICommentsRepository {
  findByPost(postId: number, userId: number): Promise<CommentRow[] | null>;
  findByUserId(userId: number, postId: number): Promise<CommentRow[] | null>;
  findById(userId: number, commentId: number): Promise<IFoundCommentRow | null>;
  findByParentId(parentId: number): Promise<CommentRow[] | null>;
  insertDocument(dto: CommentInsertDTO, executor?: TExecutor): Promise<number>;
  updateContent(commentId: number, newContent: string, executor?: TExecutor): Promise<boolean>;
  deleteDocument(commentId: number, executor?: TExecutor): Promise<boolean>;
  findNext(postId: number, userId: number, lastViewedCommentId: number, supplyCount?: number): Promise<CommentRow[]>;
  isChildOf(postId: number, commentId: number): Promise<boolean>;
}

export interface ICommentsService {
  findCommentsByPost(postId: number, userId: number): Promise<IComment[] | null>;
  findUserCommentsByPostId(postId: number, userId: number): Promise<CommentRow[] | null>;
  findCommentByCommentId(userId: number, commentId: number): Promise<IFoundComment | null>;
  findCommentsByParentId(parentId: number): Promise<CommentRow[] | null>;
  insertComment(dto: CommentInsertDTO, executor?: TExecutor): Promise<IFoundComment | null>;
  updateCommentContent(commentId: number, newContent: string, executor?: TExecutor): Promise<boolean>;
  deleteComment(commentId: number, executor?: TExecutor): Promise<boolean>;
  findNextPostComments(postId: number, userId: number, lastViewedCommentId: number, supplyCount?: number): Promise<IComment[] | null>;
  isCommentChildOf(postId: number, commentId: number): Promise<boolean>;

}

export interface IFoundCommentRow extends RowDataPacket {
  postId: number;
  commentId: number;
  userId: number;
  parentId: number;
  content: string;
  createdAt: string;
  fullName: string;
  childComments: IFoundCommentRow[];
}
export interface IFoundComment {
  postId: number;
  commentId: number;
  userId: number;
  parentId: number;
  content: string;
  createdAt: string;
  fullName: string;
  childComments: IFoundComment[];
}


export interface ICommentsController {
  insertComment(req: Request, res: Response, next: NextFunction): Promise<boolean>;
}

export interface CommentRow extends RowDataPacket {
  id: number;
  post_id: number;
  user_id: number;
  parent_id: number | null;
  content: string;
  created_at: string;
}

export interface IComment {
  id: number;
  post_id: number;
  user_id: number;
  parent_id: number | null;
  content: string;
  created_at: string;
}


export interface CommentInsertDTO {
  post_id: number;
  user_id: number;
  parent_id: number | null;
  content: string;
}
export interface CommentInsertDTO {
  post_id: number;
  user_id: number;
  parent_id: number | null;
  content: string;
}

export type AllowedInsertKeys = 'post_id' | 'user_id' | 'parent_id' | 'content';

export interface CommentBody {
  content: string;
  postId: number;
  parentId: number | null;
}
