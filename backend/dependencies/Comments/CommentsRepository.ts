import type {ResultSetHeader, Pool, RowDataPacket} from 'mysql2/promise';
import type {AllowedInsertKeys, CommentInsertDTO, CommentRow, IFoundCommentRow, ICommentsRepository} from './types.js';
import type {TExecutor} from '../../database/helper/transactionRunner.js';

export class CommentsRepository implements ICommentsRepository {
  constructor(private pool: Pool) { }
  async findByPost(postId: number, userId: number): Promise<CommentRow[] | null> {
    const query: string = `
    SELECT
    c.post_id as postId,
    c.id,
    c.user_id as userId,
    c.parent_id as parentId,
    c.content,
    DATE_FORMAT(c.created_at, '%Y-%m-%d %H:%i') as createdAt,
    CONCAT(pers.first_name, " ", pers.last_name) as fullName,
    
    (SELECT 1 FROM reactions_comment as rc WHERE rc.author_id = :userId AND rc.comment_id = c.id) as isUserReacted,
    (SELECT 1 FROM comments as comm WHERE comm.user_id = :userId AND comm.parent_id = c.id) as isUserCommented,

    (SELECT COUNT(*) FROM comments as sub WHERE sub.parent_id = c.id) as subCommentsCount,
    (SELECT COUNT(*) FROM reactions_comment as rc WHERE rc.comment_id = c.id) as subReactionCount
    
    FROM comments as c
    LEFT JOIN personal as pers ON pers.user_id = c.user_id
    WHERE c.post_id = :postId AND c.parent_id IS NULL
    ORDER BY c.id DESC
    LIMIT 2`;
    const [result] = await this.pool.query<CommentRow[]>(query, {postId, userId});
    return result.length > 0 ? result : null;
  }
  async findByUserId(userId: number, postId: number): Promise<CommentRow[] | null> {
    const query: string = 'SELECT * FROM comments WHERE user_id=:userId AND post_id=:postId';
    const [result] = await this.pool.query<CommentRow[]>(query, {userId, postId});
    return result.length > 0 ? result : null;
  }
  async findById(userId: number, commentId: number): Promise<IFoundCommentRow | null> {
    const query: string = `
    SELECT
    c.post_id as postId,
    c.id,
    c.user_id as userId,
    c.parent_id as parentId,
    c.content,
    DATE_FORMAT(c.created_at, '%Y-%m-%d %H:%i') as createdAt,
    CONCAT(pers.first_name, " ", pers.last_name) as fullName,
    
    (SELECT 1 FROM reactions_comment as rc WHERE rc.author_id = :userId AND rc.comment_id = c.id) as isUserReacted,
    (SELECT 1 FROM comments as comm WHERE comm.user_id = :userId AND comm.parent_id = c.id) as isUserCommented,

    (SELECT COUNT(*) FROM comments as sub WHERE sub.parent_id = c.id) as subCommentsCount,
    (SELECT COUNT(*) FROM reactions_comment as rc WHERE rc.comment_id = c.id) as subReactionCount
    
    FROM comments as c
    LEFT JOIN personal as pers ON pers.user_id = c.user_id
    WHERE c.id = :commentId AND c.parent_id IS NULL
    ORDER BY c.id DESC
    LIMIT 1`;
    const [[result]] = await this.pool.query<IFoundCommentRow[]>(query, {userId, commentId});
    return result ?? null;
  }

  async findNext(postId: number, userId: number, lastViewedCommentId: number, supplyCount = 5): Promise<CommentRow[]> {
    const query = `
    SELECT
    c.post_id as postId,
    c.id,
    c.user_id as userId,
    c.parent_id as parentId,
    c.content,
    DATE_FORMAT(c.created_at, '%Y-%m-%d %H:%i') as createdAt,
    CONCAT(pers.first_name, " ", pers.last_name) as fullName,
    
    (SELECT 1 FROM reactions_comment as rc WHERE rc.author_id = :userId AND rc.comment_id = c.id) as isUserReacted,
    (SELECT 1 FROM comments as comm WHERE comm.user_id = :userId AND comm.parent_id = c.id) as isUserCommented,

    (SELECT COUNT(*) FROM comments as sub WHERE sub.parent_id = c.id) as subCommentsCount,
    (SELECT COUNT(*) FROM reactions_comment as rc WHERE rc.comment_id = c.id) as subReactionCount
    
    FROM comments as c
    LEFT JOIN personal as pers ON pers.user_id = c.user_id
    WHERE c.post_id = :postId AND c.parent_id IS NULL AND c.id < :lastViewedCommentId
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
}
