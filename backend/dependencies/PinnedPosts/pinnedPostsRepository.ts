import type {
    IPinnedPostsRepository,
    PinnedPostDTO,
    PinnedPostResponse,
    PinnedPostResponseRow
} from "./types.js";
import type {Pool, ResultSetHeader} from "mysql2/promise";
import type {RowDataPacket} from "mysql2";


export class PinnedPostsRepository implements  IPinnedPostsRepository {
    constructor(private readonly pool:Pool) {}
    async delete(userId:number,pinId: number): Promise<number | undefined> {
        const query = `DELETE FROM pinned_posts WHERE user_id=:userId AND id=:pinId LIMIT 1`;
        const [result] = await this.pool.execute<ResultSetHeader>(query, {userId,pinId})
        return result.affectedRows > 0 ? pinId : undefined
    }

    async findById(userId: number, pinId: number): Promise<PinnedPostResponse | undefined> {
        const query = `SELECT pinned.id as pinned_id, post.author_id, CONCAT_WS(' ', pers.first_name, pers.last_name) as author_name,pers.avatar as author_avatar, post.id as post_id , IF(post.topic IS NOT NULL, post.topic,post.text) as post_content, DATE_FORMAT(post.created_at, '%Y-%m-%d %H:%i') as post_created_at, 
        (SELECT COUNT(*) FROM reactions_post as rp WHERE rp.post_id=post.id) as post_reaction_count, 
        (SELECT COUNT(*) FROM comments as comment WHERE comment.post_id=pinned.post_id) as post_comments_count,         
        (SELECT TRUE FROM reactions_post as rp WHERE rp.author_id=:userId AND rp.post_id=post.id) as is_user_reacted,
        (SELECT TRUE FROM comments as c WHERE c.user_id=:userId AND c.post_id=post.id) AS is_user_commented 
        FROM pinned_posts AS pinned LEFT JOIN posts AS post ON post.id=pinned.post_id LEFT JOIN personal AS pers ON pers.user_id=post.author_id  WHERE pinned.id=:pinId AND NOT (EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=post.author_id AND ba.blocked_id=:userId) OR (ba.user_id=:userId AND ba.blocked_id=post.author_id))))`;
        const [[result]] = await this.pool.query<PinnedPostResponseRow[]>(query, {userId,pinId})
        return result as PinnedPostResponse
    }

    async findByUserId(userId: number): Promise<PinnedPostResponse | undefined> {
        const query = `SELECT pinned.id as pinned_id, post.author_id, CONCAT_WS(' ', pers.first_name, pers.last_name) as author_name, pers.avatar as author_avatar,post.id as post_id , IF(post.topic IS NOT NULL, post.topic,post.text) as post_content, DATE_FORMAT(post.created_at, '%Y-%m-%d %H:%i') as post_created_at,
        (SELECT COUNT(*) FROM reactions_post as rp WHERE rp.post_id=post.id) as post_reaction_count, 
        (SELECT COUNT(*) FROM comments as comment WHERE comment.post_id=pinned.post_id) as post_comments_count,
        (SELECT 1 FROM reactions_post as rp WHERE rp.author_id=:userId AND rp.post_id=post.id) as is_user_reacted,
        (SELECT 1 FROM comments as c WHERE c.user_id=:userId AND c.post_id=post.id) as is_user_commented
         FROM pinned_posts AS pinned LEFT JOIN posts AS post ON post.id=pinned.post_id LEFT JOIN personal AS pers ON pers.user_id=post.author_id  WHERE pinned.user_id=:userId AND NOT (EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=post.author_id AND ba.blocked_id=:userId) OR (ba.user_id=:userId AND ba.blocked_id=post.author_id))))`;
        const [[result]] = await this.pool.query<PinnedPostResponseRow[]>(query, {userId})
        return result
    }

    async insert(dto: PinnedPostDTO): Promise<number | undefined> {
        const query = `INSERT INTO pinned_posts (user_id,post_id) VALUES(:user_id, :post_id) ON DUPLICATE KEY UPDATE post_id=:post_id`;
        const [result] = await this.pool.execute<ResultSetHeader>(query, {...dto})
        return result ? result.insertId : undefined
    }

    async isRowExist(pinId: number): Promise<boolean> {
        const query = 'SELECT 1 FROM pinned_posts as pp WHERE pp.id=:pinId';
        const [[result]] = await this.pool.query<RowDataPacket[]>(query, {pinId});
        return !!result
    }

    async isRowAlignedToUser(userId:number,pinId:number):Promise<number | undefined> {
        const query:string = `SELECT pp.post_id FROM pinned_posts AS pp WHERE pp.id=:pinId AND pp.user_id=:userId LIMIT 1`;
        const [[result]] = await this.pool.query<PinnedPostResponseRow[]>(query,{userId,pinId});
        return result !== undefined ? result['post_id'] : undefined
    }

}