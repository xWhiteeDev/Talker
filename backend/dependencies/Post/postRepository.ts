import type {ResultSetHeader, ExecuteValues, Pool, RowDataPacket} from 'mysql2/promise';
import type {IPostRepository, PostInsertDTO, PostRow, PostUpdateDTO} from './types.js';
export class PostRepository implements IPostRepository {
  constructor(private pool: Pool) {

  }

  async findById(id: number, userId: number): Promise<PostRow | undefined> {
    const query = `
    SELECT 
      posts.id AS id,
      DATE_FORMAT(posts.created_at, '%Y-%m-%d %H:%i') as created_at, 
      posts.author_id,
      posts.text,
      posts.topic,
      posts.visible_for,
      CONCAT(pers.first_name, " ", pers.last_name) as full_name,
      pers.avatar as avatar,
      (SELECT avatar FROM personal WHERE user_id=:userId LIMIT 1) as client_avatar, 
      MAX(CASE WHEN reactions_post.author_id = :userId AND reactions_post.post_id=:id THEN TRUE END) AS user_reaction,
      MAX(CASE WHEN comments.user_id = :userId AND comments.post_id=:id THEN TRUE END) AS user_comment,
      MAX(CASE WHEN sp.user_id = :userId AND sp.post_id=:id THEN TRUE END) AS user_saved,
      (SELECT COUNT(*) FROM reactions_post AS r WHERE r.post_id=:id) AS reaction_count,
      (SELECT COUNT(*) FROM comments AS c WHERE c.post_id=:id) AS comments_count,
      (EXISTS(SELECT 1 FROM pinned_posts AS pp WHERE pp.post_id=posts.id AND pp.user_id=:userId)) as user_pin,
      posts.photo,
      posts.video,
      posts.file,
      posts.gif,
      posts.tagged_users,
      posts.pinned_place
    FROM posts 
    JOIN personal as pers 
      ON posts.author_id = pers.user_id 
    LEFT JOIN reactions_post 
      ON reactions_post.post_id = posts.id 
    LEFT JOIN comments 
      ON comments.post_id = posts.id 
    LEFT JOIN saved_posts as sp
      ON sp.post_id = posts.id 
    WHERE (
      (posts.visible_for = 'public'  
      OR (
        posts.visible_for = 'friends' 
        AND posts.author_id IN (
          SELECT 
          CASE WHEN user_id = :userId THEN friend_id ELSE user_id END 
        FROM friendships 
        WHERE (user_id = :userId OR friend_id = :userId) 
          AND status = 'accepted'
      ) OR posts.author_id=:userId
    ) OR (posts.visible_for = 'private' AND posts.author_id=:userId)) 
  ) AND posts.id=:id AND NOT (EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=:userId AND ba.blocked_id=posts.author_id) OR (ba.user_id=posts.author_id AND ba.blocked_id=:userId))))
  GROUP BY posts.id
  LIMIT 1
`;
    const [[result]] = await this.pool.query<PostRow[]>(query, {id, userId});
    return result;
  }
  async getRelatedWithAuthor(userId: number, targetId: number, lastPostId: number | null): Promise<PostRow[]> {
    const query: string = `
  SELECT 
    posts.id AS id,
    DATE_FORMAT(posts.created_at, '%Y-%m-%d %H:%i') as created_at, 
    posts.author_id,
    posts.text,
    posts.topic,
    posts.visible_for,
    CONCAT(pers.first_name, " ", pers.last_name) as full_name,
    pers.avatar as avatar,
    EXISTS(SELECT 1 FROM reactions_post AS r WHERE r.post_id=posts.id AND r.author_id=:userId) AS user_reaction,
    EXISTS(SELECT 1 FROM comments AS c WHERE c.post_id=posts.id AND c.user_id=:userId) AS user_comment,
    EXISTS(SELECT 1 FROM saved_posts AS sp WHERE sp.post_id=posts.id AND sp.user_id=:userId) AS user_saved,
    (SELECT COUNT(*) FROM reactions_post AS r WHERE r.post_id=posts.id) AS reaction_count,
    (SELECT COUNT(*) FROM comments AS c WHERE c.post_id=posts.id) AS comments_count,
    (EXISTS(SELECT 1 FROM pinned_posts AS pp WHERE pp.post_id=posts.id AND pp.user_id=:userId)) as user_pin,

    posts.photo,
    posts.video,
    posts.file,
    posts.gif,
    posts.tagged_users,
    posts.pinned_place,
    posts.related_user as related_user_id,
    (SELECT CONCAT_WS(" ", first_name, last_name) FROM personal WHERE user_id=posts.related_user LIMIT 1) as related_user_full_name  FROM posts 
    JOIN personal AS pers 
    ON posts.author_id = pers.user_id 
    WHERE (:lastPostId IS NULL OR posts.id < :lastPostId)
      AND (
        (
          posts.author_id = :targetId
          AND (
            :userId = :targetId
            OR posts.visible_for = 'public'
            OR (
              posts.visible_for = 'friends'
              AND EXISTS (
                SELECT 1 FROM friendships AS f
                WHERE f.status = 'accepted'
                  AND (
                    (f.user_id = :userId AND f.friend_id = :targetId)
                    OR (f.user_id = :targetId AND f.friend_id = :userId)
                  )
              )
            )
          )
        )
        OR (
          posts.related_user = :targetId
          AND NOT EXISTS (
            SELECT 1 FROM blocked_accounts
            WHERE user_id = posts.author_id AND blocked_id = :userId
          )
        )
      ) AND NOT (EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=:userId AND ba.blocked_id=posts.author_id) OR (ba.user_id=posts.author_id AND ba.blocked_id=:userId))))
    GROUP BY posts.id
    ORDER BY posts.id DESC
    LIMIT 3`;
    const [result] = await this.pool.query<PostRow[]>(query, {userId, targetId, lastPostId});
    return result;
  }

  async insert(dto: PostInsertDTO, executor: Pool = this.pool): Promise<number> {
    const query: string =
      'INSERT INTO posts (author_id, text, topic, visible_for,photo,video,file,gif,tagged_users,pinned_place,related_user) VALUES (:author_id, :text, :topic, :visible_for, :photo, :video, :file, :gif, :tagged_users, :pinned_place, :related_user)';
    const [result] = await executor.execute<ResultSetHeader>(query, {
      author_id: dto.author_id,
      text: dto.text,
      visible_for: dto.visible_for,
      topic: dto.topic ?? null,
      photo: dto.photo && dto.photo?.length > 0 ? JSON.stringify(dto.photo) : null,
      video: dto.video && dto.video?.length > 0 ? JSON.stringify(dto.video) : null,
      file: dto.file && dto.file?.length > 0 ? JSON.stringify(dto.file) : null,
      gif: dto.gif && dto.gif.length > 0 ? JSON.stringify(dto.gif) : null,
      tagged_users: dto.tagged_users ? JSON.stringify(dto.tagged_users) : null,
      pinned_place: dto.pinned_place ?? null,
      related_user: dto.related_user ?? null
    });
    return result.insertId;
  }
  async update(id: number, dto: PostUpdateDTO, executor: Pool = this.pool): Promise<boolean> {
    const allowedKeysToUpdate: (keyof PostUpdateDTO)[] = [
      'text',
      'topic',
      'visible_for',
      'photo',
      'video',
      'file',
      'gif',
      'tagged_users',
      'pinned_place',
    ] as const;
    let key: keyof PostUpdateDTO;
    const updateKeys: string[] = [];
    const updateParams: Partial<Record<keyof PostUpdateDTO, unknown>> = {};
    for (key in dto) {
      if (!allowedKeysToUpdate.includes(key)) continue;
      if (dto[key] == undefined) continue;
      const fullKeyName: string = `${key}=:${key}`;
      updateKeys.push(fullKeyName);
      if (typeof dto[key] == 'object' && dto[key] !== null) {
        updateParams[key] = JSON.stringify(dto[key]);
      } else {
        updateParams[key] = dto[key];
      }
    }
    if (Object.keys(updateParams).length == 0) return false;
    const connectedQueryValues: string = updateKeys.join(',');
    const fullLiteralQueryString: string = `UPDATE posts SET ${connectedQueryValues} WHERE id=:id LIMIT 1`;
    const [result] = await executor.execute<ResultSetHeader>(fullLiteralQueryString, {id, ...updateParams} as ExecuteValues);
    return result.affectedRows > 0;
  }
  async delete(userId:number,id: number, executor: Pool = this.pool): Promise<boolean> {
    const query: string = 'DELETE FROM posts WHERE author_id=:userId AND id=:id LIMIT 1';
    const [result] = await executor.execute<ResultSetHeader>(query, {userId,id});
    return result.affectedRows > 0;
  }
  async findAll(userId: number): Promise<PostRow[]> {
    const query: string = `
  SELECT 
    posts.id AS id,
    DATE_FORMAT(posts.created_at, '%Y-%m-%d %H:%i') as created_at, 
    posts.author_id,
    posts.text,
    posts.topic,
    posts.visible_for,
    CONCAT(pers.first_name, " ", pers.last_name) as full_name,
    pers.avatar as avatar,

    MAX(CASE WHEN reactions_post.author_id = :userId AND reactions_post.post_id=posts.id THEN TRUE END) AS user_reaction,
    MAX(CASE WHEN comments.user_id = :userId AND comments.post_id=posts.id THEN TRUE END) AS user_comment,
    MAX(CASE WHEN sp.user_id = :userId AND sp.post_id=posts.id THEN TRUE END) AS user_saved,
    (SELECT COUNT(*) FROM reactions_post AS r WHERE r.post_id=posts.id) AS reaction_count,
    (SELECT COUNT(*) FROM comments AS c WHERE c.post_id=posts.id) AS comments_count,
    (EXISTS(SELECT 1 FROM pinned_posts AS pp WHERE pp.post_id=posts.id)) as user_pin,
    posts.photo,
    posts.video,
    posts.file,
    posts.gif,
    posts.tagged_users,
    posts.pinned_place,
    posts.related_user as related_user_id,
    (SELECT CONCAT_WS(" ", first_name, last_name) FROM personal WHERE user_id=posts.related_user LIMIT 1) as related_user_full_name 
  FROM posts 
  JOIN personal as pers 
    ON posts.author_id = pers.user_id 
  LEFT JOIN reactions_post 
    ON reactions_post.post_id = posts.id 
  LEFT JOIN comments 
    ON comments.post_id = posts.id 
      LEFT JOIN saved_posts as sp
    ON sp.post_id = posts.id 
  WHERE NOT (EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=:userId AND ba.blocked_id=posts.author_id) OR (ba.user_id=posts.author_id AND ba.blocked_id=:userId)))) AND (
    posts.visible_for = 'public' 
    OR (
      posts.visible_for = 'friends' 
      AND posts.author_id IN (
        SELECT 
          CASE WHEN user_id = :userId THEN friend_id ELSE user_id END 
        FROM friendships 
        WHERE (user_id = :userId OR friend_id = :userId) 
          AND status = 'accepted'
      ) OR posts.author_id=:userId
    ) OR (posts.visible_for = 'private' AND posts.author_id=:userId)
  )  
  GROUP BY posts.id 
  ORDER BY posts.id DESC
  LIMIT 6
`;
    const [result] = await this.pool.query<PostRow[]>(query, {userId});
    return result;
  }
  async getMorePosts(userId: number, lastPostId: number | null): Promise<PostRow[]> {
    const query = `
    SELECT 
    posts.id AS id,
    DATE_FORMAT(posts.created_at, '%Y-%m-%d %H:%i') as created_at, 
    posts.author_id,
    posts.text,
    posts.topic,
    posts.visible_for,
    CONCAT(pers.first_name, " ", pers.last_name) as full_name,
    pers.avatar as avatar,

    MAX(CASE WHEN reactions_post.author_id = :userId AND reactions_post.post_id=posts.id THEN TRUE END) AS user_reaction,
    MAX(CASE WHEN comments.user_id = :userId AND comments.post_id=posts.id THEN TRUE END) AS user_comment,
    MAX(CASE WHEN sp.user_id = :userId AND sp.post_id=posts.id THEN TRUE END) AS user_saved,
    (SELECT COUNT(*) FROM reactions_post AS r WHERE r.post_id=posts.id AND NOT EXISTS(SELECT 1 FROM blocked_accounts AS ba 
                                                                                               WHERE ((ba.user_id=:userId AND ba.blocked_id=r.author_id) OR (ba.user_id=r.author_id AND ba.blocked_id=:userId) ) )) AS reaction_count,
    (SELECT COUNT(*) FROM comments AS c WHERE c.post_id=posts.id AND NOT EXISTS(SELECT 1 FROM blocked_accounts AS ba 
                                                                                         WHERE ((ba.user_id=:userId AND ba.blocked_id=c.user_id) OR (ba.user_id=c.user_id AND ba.blocked_id=:userId) ) )) AS comments_count,
    (EXISTS(SELECT 1 FROM pinned_posts AS pp WHERE pp.post_id=posts.id)) as user_pin,
    posts.photo,
    posts.video,
    posts.file,
    posts.gif,
    posts.tagged_users,
    posts.pinned_place,
    posts.related_user as related_user_id,
    (SELECT CONCAT_WS(" ", first_name, last_name) FROM personal WHERE user_id=posts.related_user LIMIT 1) as related_user_full_name 
    FROM posts 
    JOIN personal as pers 
    ON posts.author_id = pers.user_id 
    LEFT JOIN reactions_post 
    ON reactions_post.post_id = posts.id 
    LEFT JOIN comments 
    ON comments.post_id = posts.id 
      LEFT JOIN saved_posts as sp
    ON sp.post_id = posts.id 
    WHERE NOT (EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=:userId AND ba.blocked_id=posts.author_id) OR (ba.user_id=posts.author_id AND ba.blocked_id=:userId)))) AND (posts.visible_for = 'public'  
    OR (
      posts.visible_for = 'friends' 
      AND posts.author_id IN (
        SELECT 
          CASE WHEN user_id = :userId THEN friend_id ELSE user_id END 
        FROM friendships 
        WHERE (user_id = :userId OR friend_id = :userId) 
          AND status = 'accepted'
      ) OR posts.author_id=:userId
    ) OR (posts.visible_for = 'private' AND posts.author_id=:userId)) 
     AND (:lastPostId IS NULL OR posts.id < :lastPostId)
    GROUP BY posts.id 
    ORDER BY posts.id DESC
    LIMIT 3
    `;
    const [result] = await this.pool.query<PostRow[]>(query, {userId, lastPostId});
    return result;
  }
  async canInteract(postId: number, userId: number): Promise<boolean> {
    const query: string = `
    WITH friends_list AS (
      SELECT
        CASE
          WHEN user_id = :userId THEN friend_id
          ELSE user_id
        END AS other_id
      FROM friendships
      WHERE status = 'accepted'
        AND :userId IN (user_id, friend_id)
    )
    SELECT 1
    FROM posts AS p 
    
    WHERE p.id = :postId
      AND NOT (EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=:userId AND ba.blocked_id=p.author_id) OR (ba.user_id=p.author_id AND ba.blocked_id=:userId))))
      AND (
        (
          p.related_user IS NOT NULL
          AND (
            (
              p.author_id = :userId
              AND p.related_user IN (SELECT other_id FROM friends_list)
            )
            OR (
              p.related_user = :userId
              AND p.author_id IN (SELECT other_id FROM friends_list)
            )
            OR (
              p.author_id IN (SELECT other_id FROM friends_list)
              AND p.related_user IN (SELECT other_id FROM friends_list)
            )
          )
        )
        OR (
          p.related_user IS NULL
          AND (
            p.author_id = :userId
            OR p.visible_for = 'public'
            OR (
              p.visible_for = 'friends'
              AND p.author_id IN (SELECT other_id FROM friends_list)
            )
          )
        )
      )
  `;
    const [[result]] = await this.pool.query<RowDataPacket[]>(query, {postId, userId});
    return result !== undefined;
  }
}
