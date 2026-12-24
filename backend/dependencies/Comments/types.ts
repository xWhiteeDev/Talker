import type {RowDataPacket} from 'mysql2';
import type {Request, Response, NextFunction} from 'express';
import type {TExecutor} from '../../database/helper/transactionRunner.js';

export interface ICommentsRepository {
  findByPost(postId: number, userId: number): Promise<CommentRow[] | null>;
  findByUserId(userId: number, postId: number): Promise<CommentRow[] | null>;
  findById(userId: number, commentId: number): Promise<FoundCommentRow | null>;
  findByParentId(parentId: number): Promise<CommentRow[] | null>;
  insertDocument(dto: CommentInsertDTO, executor?: TExecutor): Promise<number>;
  updateContent(commentId: number, newContent: string, executor?: TExecutor): Promise<boolean>;
  deleteDocument(commentId: number, executor?: TExecutor): Promise<boolean>;
  findNext(postId: number, userId: number, lastViewedCommentId: number | null, supplyCount?: number): Promise<CommentRow[]>;
  isChildOf(postId: number, commentId: number): Promise<boolean>;
  findCommentsForPostWithUser(postId: number, userId: number): Promise<ShortCommentInfoRow | null>;
}

export interface ICommentsService {
  findCommentsByPost(postId: number, userId: number): Promise<Comment[] | null>;
  findUserCommentsByPostId(postId: number, userId: number): Promise<CommentRow[] | null>;
  findCommentByCommentId(userId: number, commentId: number): Promise<FoundComment | null>;
  findCommentsByParentId(parentId: number): Promise<CommentRow[] | null>;
  insertComment(dto: CommentInsertDTO, executor?: TExecutor): Promise<CommentResponse | null>;
  updateCommentContent(commentId: number, newContent: string, executor?: TExecutor): Promise<boolean>;
  deleteComment(commentId: number, executor?: TExecutor): Promise<boolean>;
  isCommentChildOf(postId: number, commentId: number): Promise<boolean>;
  findCommentsForPostWithUser(postId: number, userId: number): Promise<ShortCommentInfo | null>;
  findNextComments(postId: number, userId: number, lastViewedCommentId: number | null, supplyCount?: number): Promise<CommentRow[] | null>;
}

export interface FoundComment {
  post_id: number;
  id: number;
  user_id: number;
  parent_id: number | null;
  content: string;
  created_at: string;
  full_name: string;
  is_user_reacted: number | null;
  is_user_commented: number | null;
  sub_comments_count: number;
  sub_reactions_count: number;
  author_avatar:string;
}
export interface FoundCommentRow extends FoundComment, RowDataPacket {}

export interface CommentResponse {
  comment: FoundComment;
  actualState: ShortCommentInfo;
}
export interface ShortCommentInfo {
  comments: number;
  is_user_interacted: number;
}
export interface ShortCommentInfoRow extends ShortCommentInfo, RowDataPacket {}

export interface ICommentsController {
  insertComment(req: Request, res: Response, next: NextFunction): Promise<boolean>;
}


export interface Comment {
  id: number;
  post_id: number;
  user_id: number;
  parent_id: number | null;
  content: string;
  created_at: string;
}
export interface CommentRow extends Comment, RowDataPacket {}


export interface CommentInsertDTO {
  post_id: number;
  user_id: number;
  parent_id: number | null;
  content: string;
}

export type AllowedInsertKeys = 'post_id' | 'user_id' | 'parent_id' | 'content';

export interface CommentBody {
  content: string;
  post_id: number;
  parent_id: number | null;
}
