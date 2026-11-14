import type { ResultSetHeader, Pool } from 'mysql2/promise';
import type {
  IFriendshipRepository,
  FriendsRelation,
  FriendsRelationRow,
  FriendsRelationInsertDTO,
  FriendsRelationUpdateDTO,
  AcceptedRelationRow,
} from './types.js';

export class friendshipRepository implements IFriendshipRepository {
  constructor(private pool: Pool) {}
  async findById(id: number): Promise<FriendsRelation | undefined> {
    const query: string = 'SELECT * FROM friendships WHERE id=:id LIMIT 1';
    const [[result]] = await this.pool.query<FriendsRelationRow[]>(query, { id });
    return result as FriendsRelation | undefined;
  }
  async findByUserId(userId: number): Promise<FriendsRelation[] | undefined> {
    const query: string = 'SELECT * FROM friendships WHERE user_id=:userId OR friend_id=:userId';
    const [result] = await this.pool.query<FriendsRelationRow[]>(query, { userId });
    return result as FriendsRelation[] | undefined;
  }
  async findRelationBetween(userId: number, otherId: number, status?: string): Promise<FriendsRelation | undefined> {
    let query: string;
    if (status) {
      query = `SELECT * FROM friendships WHERE (user_id=:userId AND friend_id=:otherId AND status=:status) OR (user_id=:otherId AND friend_id=:userId AND status=:status) LIMIT 1`;
    } else {
      query = `SELECT * FROM friendships WHERE (user_id=:userId AND friend_id=:otherId) OR (user_id=:otherId AND friend_id=:userId) LIMIT 1`;
    }
    const [[result]] = await this.pool.query<FriendsRelationRow[]>(query, { userId, otherId, status });
    return result as FriendsRelation | undefined;
  }
  async findAllAcceptedRelations(userId: number): Promise<AcceptedRelationRow[] | undefined> {
    const query = `SELECT base.other_user_id, CONCAT(personal.first_name," ",personal.last_name) as full_name, base.id FROM (
      SELECT status, id, CASE WHEN user_id=:userId THEN friend_id ELSE user_id END AS other_user_id FROM friendships WHERE (status='accepted' AND (user_id=:userId OR friend_id=:userId))
    ) as base 
     LEFT JOIN personal ON personal.user_id = base.other_user_id ORDER BY base.id DESC LIMIT 9`;
    const [result] = await this.pool.query<AcceptedRelationRow[]>(query, { userId });
    return result
  }

  async insert(dto: FriendsRelationInsertDTO, executor:Pool = this.pool): Promise<boolean> {
    const query: string = 'INSERT INTO friendships (user_id,friend_id,status) VALUES (:user_id,:friend_id,:status)';
    const [result] = await executor.execute<ResultSetHeader>(query, {
      user_id: dto.user_id,
      friend_id: dto.friend_id,
      status: dto.status,
    });
    return result.affectedRows > 0;
  }
  async update(userId: number, otherId: number, { status }: FriendsRelationUpdateDTO, executor:Pool = this.pool): Promise<boolean> {
    const query: string =
      'UPDATE friendships SET status=:status WHERE (user_id=:userId AND friend_id=:otherId) OR (user_id=:otherId AND friend_id=:userId)';
    const [result] = await executor.execute<ResultSetHeader>(query, { userId, otherId, status });
    return result.affectedRows > 0;
  }
  async delete(userId: number, otherId: number, executor:Pool = this.pool): Promise<boolean> {
    const query: string =
      'DELETE FROM friendships WHERE (user_id=:userId AND friend_id=:otherId) OR (user_id=:otherId AND friend_id=:userId)';
    const [result] = await executor.execute<ResultSetHeader>(query, { userId, otherId });
    return result.affectedRows > 0;
  }
}
