import type {ResultSetHeader, Pool, RowDataPacket} from 'mysql2/promise';
import type {AllowedInsertKeys, CommentInsertDTO, CommentRow, FoundCommentRow, ICommentsRepository, ShortCommentInfoRow} from './types.js';
import type {TExecutor} from '../../database/helper/transactionRunner.js';

export class CommentsRepository implements ICommentsRepository {
  constructor(private pool: Pool) { }
  async findByPost(postId: number, userId: number): Promise<CommentRow[] | null> {
    const query: string = `
    SELECT
    c.post_id,
    c.id,
    c.user_id,
    c.parent_id,
    c.content,
    pers.avatar AS author_avatar,
    DATE_FORMAT(c.created_at, '%Y-%m-%dT%H:%iZ') as created_at,
    CONCAT(pers.first_name, " ", pers.last_name) as full_name,
    
    (SELECT 1 FROM reactions_comment AS rc WHERE rc.author_id = :userId AND rc.comment_id = c.id) as is_user_reacted,
    (SELECT 1 FROM comments as comm WHERE comm.user_id = :userId AND comm.parent_id = c.id) as is_user_commented,

    (SELECT COUNT(*) FROM comments AS sub WHERE sub.parent_id = c.id) as sub_comments_count,
    (SELECT COUNT(*) FROM reactions_comment AS rc WHERE rc.comment_id = c.id) as sub_reactions_count
    
    FROM comments as c
    LEFT JOIN personal as pers ON pers.user_id = c.user_id
    WHERE c.post_id = :postId AND c.parent_id IS NULL AND NOT EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=:userId AND ba.blocked_id=c.user_id) OR (ba.user_id=c.user_id AND ba.blocked_id=:userId)) )
    ORDER BY c.id DESC
    LIMIT 5`;
    const [result] = await this.pool.query<CommentRow[]>(query, {postId, userId});
    return result.length > 0 ? result : null;
  }
  async findByUserId(userId: number, postId: number): Promise<CommentRow[] | null> {
    const query: string = 'SELECT * FROM comments WHERE user_id=:userId AND post_id=:postId';
    const [result] = await this.pool.query<CommentRow[]>(query, {userId, postId});
    return result.length > 0 ? result : null;
  }
  async findById(userId: number, commentId: number): Promise<FoundCommentRow | null> {
    const query: string = `
    SELECT
    c.post_id,
    c.id,
    c.user_id,
    c.parent_id,
    c.content,
    pers.avatar as author_avatar,
    DATE_FORMAT(c.created_at, '%Y-%m-%dT%H:%iZ') as created_at,
    CONCAT(pers.first_name, " ", pers.last_name) as full_name,
    
    (SELECT 1 FROM reactions_comment as rc WHERE rc.author_id = :userId AND rc.comment_id = c.id) as is_user_reacted,
    (SELECT 1 FROM comments as comm WHERE comm.user_id = :userId AND comm.parent_id = c.id) as is_user_commented,

    (SELECT COUNT(*) FROM comments as sub WHERE sub.parent_id = c.id) as sub_comments_count,
    (SELECT COUNT(*) FROM reactions_comment as rc WHERE rc.comment_id = c.id) as sub_reactions_count
    
    FROM comments as c
    LEFT JOIN personal as pers ON pers.user_id = c.user_id
    WHERE c.id = :commentId AND c.parent_id IS NULL AND NOT EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=:userId AND ba.blocked_id=c.user_id) OR (ba.user_id=c.user_id AND ba.blocked_id=:userId)) )
    ORDER BY c.id DESC
    LIMIT 1`;
    const [[result]] = await this.pool.query<FoundCommentRow[]>(query, {userId, commentId});
    return result ?? null;
  }

  async findNext(postId: number, userId: number, lastViewedCommentId: number | null, supplyCount = 5): Promise<CommentRow[]> {
    const query = `
    SELECT
    c.post_id,
    c.id,
    c.user_id,
    c.parent_id,
    c.content,
    pers.avatar as author_avatar,
    DATE_FORMAT(c.created_at, '%Y-%m-%dT%H:%iZ') as created_at,
    CONCAT(pers.first_name, " ", pers.last_name) as full_name,
    
    (SELECT 1 FROM reactions_comment as rc WHERE rc.author_id = :userId AND rc.comment_id = c.id) as is_user_reacted,
    (SELECT 1 FROM comments as comm WHERE comm.user_id = :userId AND comm.parent_id = c.id) as is_user_commented,

    (SELECT COUNT(*) FROM comments as sub WHERE sub.parent_id = c.id AND sub.post_id=:postId) as sub_comments_count,
    (SELECT COUNT(*) FROM reactions_comment as rc WHERE rc.comment_id = c.id) as sub_reactions_count
    
    FROM comments as c
    LEFT JOIN personal as pers ON pers.user_id = c.user_id
    WHERE c.post_id = :postId AND c.parent_id IS NULL AND (:lastViewedCommentId IS NULL OR c.id < :lastViewedCommentId) AND NOT EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=:userId AND ba.blocked_id=c.user_id) OR (ba.user_id=c.user_id AND ba.blocked_id=:userId)) )
    ORDER BY c.id DESC
    LIMIT :supplyCount`;
    const [result] = await this.pool.query<CommentRow[]>(query, {postId, userId, lastViewedCommentId, supplyCount});
    return result;
  }

  async isChildOf(postId: number, commentId: number): Promise<boolean> {
    const query: string = `SELECT 1 FROM comments WHERE post_id=:postId AND id=:commentId LIMIT 1`;
    const [[result]] = await this.pool.query<RowDataPacket[]>(query, {postId, commentId});
    return result !== undefined;
  }

  async findByParentId(parentId: number): Promise<CommentRow[] | null> {
    const query: string = 'SELECT * FROM comments WHERE parent_id=:parentId';
    const [result] = await this.pool.query<CommentRow[]>(query, {parentId});
    return result.length > 0 ? result : null;
  }
  async insertDocument(dto: CommentInsertDTO, executor: TExecutor = this.pool): Promise<number> {
    const allowedKeys: AllowedInsertKeys[] = ['post_id', 'user_id', 'parent_id', 'content'];
    const queryKeys: string[] = [];
    const queryParams: Record<string, any> = {};
    let key: keyof CommentInsertDTO;
    for (key in dto) {
      if (!allowedKeys.includes(key)) continue;
      queryKeys.push(key);
      queryParams[key] = dto[key];
      if (!queryParams[key]) {
        queryParams[key] = null;
      }
    }
    const query = `INSERT INTO comments (${queryKeys.join(',')}) VALUES(${queryKeys.map((v) => `:${v}`).join(',')})`;
    const [result] = await executor.execute<ResultSetHeader>(query, {...queryParams});
    return result.insertId;
  }
  async updateContent(commentId: number, newContent: string, executor: TExecutor = this.pool): Promise<boolean> {
    const query: string = 'UPDATE comments SET content=:newContent WHERE id=:commentId';
    const [result] = await executor.execute<ResultSetHeader>(query, {commentId, newContent});
    return result.affectedRows > 0;
  }
  async deleteDocument(commentId: number, executor: TExecutor = this.pool): Promise<boolean> {
    const query: string = 'DELETE FROM comments WHERE id=:commentId';
    const [result] = await executor.execute<ResultSetHeader>(query, {commentId});
    return result.affectedRows > 0;
  }
  async findCommentsForPostWithUser(postId: number, userId: number): Promise<ShortCommentInfoRow | null> {
    const query: string = 'SELECT (SELECT COUNT(*) FROM comments as comment WHERE comment.post_id=:postId AND NOT EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=:userId AND ba.blocked_id=comment.user_id) OR (ba.user_id=comment.user_id AND ba.blocked_id=:userId)))) AS comments, EXISTS(SELECT 1 FROM comments as c WHERE c.post_id=:postId AND c.user_id=:userId ) AS is_user_interacted';
    const [[result]] = await this.pool.query<ShortCommentInfoRow[]>(query, {postId, userId});
    return result ?? null;
  }
}
