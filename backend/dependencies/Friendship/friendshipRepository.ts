import type {ResultSetHeader, Pool, RowDataPacket} from 'mysql2/promise';
import type {
  IFriendshipRepository,
  FriendsRelation,
  FriendsRelationRow,
  FriendsRelationInsertDTO,
  FriendsRelationUpdateDTO,
  AcceptedRelationRow, PendingRelationRow, PendingRelation, FriendsByBirthday,
} from './types.js';

export class friendshipRepository implements IFriendshipRepository {
  constructor(private pool: Pool) { }
  async findById(id: number): Promise<FriendsRelation | undefined> {
    const query: string = 'SELECT * FROM friendships WHERE id=:id LIMIT 1';
    const [[result]] = await this.pool.query<FriendsRelationRow[]>(query, {id});
    return result as FriendsRelation | undefined;
  }
  async findByUserId(userId: number): Promise<FriendsRelation[]> {
    const query: string = 'SELECT * FROM friendships WHERE user_id=:userId OR friend_id=:userId';
    const [result] = await this.pool.query<FriendsRelationRow[]>(query, {userId});
    return result as FriendsRelation[];
  }
  async findRelationBetween(userId: number, otherId: number, status?: string): Promise<FriendsRelation | undefined> {
    let query: string;
    if (status) {
      query = `SELECT * FROM friendships WHERE (user_id=:userId AND friend_id=:otherId AND status=:status) OR (user_id=:otherId AND friend_id=:userId AND status=:status) LIMIT 1`;
    } else {
      query = `SELECT * FROM friendships WHERE (user_id=:userId AND friend_id=:otherId) OR (user_id=:otherId AND friend_id=:userId) LIMIT 1`;
    }
    const [[result]] = await this.pool.query<FriendsRelationRow[]>(query, {userId, otherId, status});
    return result as FriendsRelation | undefined;
  }
  async findAllAcceptedRelations(userId: number): Promise<AcceptedRelationRow[]> {
    const query = `SELECT base.other_user_id, CONCAT(personal.first_name," ",personal.last_name) as full_name, base.id FROM (
      SELECT status, id, (CASE WHEN user_id=:userId THEN friend_id ELSE user_id END) AS other_user_id FROM friendships WHERE  (status='accepted' AND (user_id=:userId OR friend_id=:userId))
    ) as base LEFT JOIN personal ON personal.user_id = base.other_user_id WHERE NOT EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=:userId AND ba.blocked_id=base.other_user_id) OR (ba.user_id=base.other_user_id AND ba.blocked_id=:userId))) ORDER BY base.id DESC LIMIT 9`;
    const [result] = await this.pool.query<AcceptedRelationRow[]>(query, {userId});
    return result;
  }
  async findAllRequests(userId:number):Promise<PendingRelation[]> {
    const query = `
    WITH user_pending_requests AS (
     SELECT user_id as other_id, created_at from friendships WHERE friend_id=:userId AND status="pending"
    ), 
    personalized_requests AS (SELECT upr.other_id as id, upr.created_at, CONCAT_WS(" ", p.first_name, p.last_name) as full_name, p.avatar FROM user_pending_requests as upr LEFT JOIN personal as p ON p.user_id= upr.other_id)
    SELECT * FROM personalized_requests LIMIT 5`
    const [result] = await this.pool.query<PendingRelationRow[]>(query, {userId});
    return result as PendingRelation[];
  }
  async findNearestByBirthday(userId: number): Promise<FriendsByBirthday[]> {
    const query:string = `
    WITH user_friends AS ( 
        SELECT (CASE WHEN user_id=:userId THEN friend_id ELSE user_id END) as other_id FROM friendships WHERE status='accepted' AND (user_id=:userId OR friend_id=:userId )
    ),
    personalized_friends AS (SELECT p.birth_date , p.user_id ,CONCAT_WS(" ", p.first_name, p.last_name) as full_name FROM user_friends as f INNER JOIN personal as p ON p.user_id=f.other_id WHERE MONTH(p.birth_date)=MONTH(CURDATE()) AND DAY(p.birth_date)=DAY(CURDATE()))
    SELECT * FROM personalized_friends LIMIT 5
    `
    const [result] = await this.pool.query<FriendsByBirthday extends RowDataPacket ? FriendsByBirthday[] : []>(query, {userId});
    return result
  }
  async insert(dto: FriendsRelationInsertDTO, executor: Pool = this.pool): Promise<boolean> {
    const query: string = 'INSERT INTO friendships (user_id,friend_id,status) VALUES (:user_id,:friend_id,:status)';
    const [result] = await executor.execute<ResultSetHeader>(query, {...dto});
    return result.affectedRows > 0;
  }
  async update(userId: number, otherId: number, {status}: FriendsRelationUpdateDTO, executor: Pool = this.pool): Promise<boolean> {
    const query: string =
      'UPDATE friendships SET status=:status WHERE ((user_id=:userId AND friend_id=:otherId) OR (user_id=:otherId AND friend_id=:userId))';
    const [result] = await executor.execute<ResultSetHeader>(query, {userId, otherId, status});
    return result.affectedRows > 0;
  }
  async delete(userId: number, otherId: number, executor: Pool = this.pool): Promise<boolean> {
    const query: string =
      'DELETE FROM friendships WHERE ((user_id=:userId AND friend_id=:otherId) OR (user_id=:otherId AND friend_id=:userId))';
    const [result] = await executor.execute<ResultSetHeader>(query, {userId, otherId});
    return result.affectedRows > 0;
  }
}
