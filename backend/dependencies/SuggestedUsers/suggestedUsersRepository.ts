import type {ISuggestedUsersRepository, SuggestedUser, SuggestedUserRow} from "./types.js";
import type {Pool} from "mysql2/promise";


export class SuggestedUsersRepository implements  ISuggestedUsersRepository {
    constructor (private readonly pool:Pool) {
    }
    async findSuggested(userId: number, limit: number = 10): Promise<SuggestedUser[]> {
       const query:string = `WITH user_friend_requests AS (
        SELECT (IF (f.user_id=:userId, f.friend_id, f.user_id)) as pending_user_id FROM friendships as f WHERE (f.status='pending' AND (f.user_id=:userId OR f.friend_id=:userId))
       ),
       user_friends AS (
            SELECT (IF(f.user_id=:userId, f.friend_id,f.user_id)) as other_id FROM friendships as f WHERE (f.status='accepted')AND (f.user_id=:userId OR f.friend_id=:userId)
       ), 
       friend_friends AS (
           SELECT uf.other_id, (IF(f.user_id=uf.other_id, f.friend_id,f.user_id)) as mutual_friend_id, f.status as mutual_status FROM friendships as f 
               LEFT JOIN user_friends as uf ON TRUE WHERE NOT(f.user_id=:userId OR f.friend_id=:userId) AND NOT (EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ba.user_id=:userId AND ba.blocked_id = (IF(f.user_id=uf.other_id, f.friend_id,f.user_id))) OR (EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ba.user_id=(IF(f.user_id=uf.other_id, f.friend_id,f.user_id)) AND ba.blocked_id=:userId))) AND (f.status='accepted' AND (f.user_id=uf.other_id OR f.friend_id=uf.other_id))
       ),mutual_friends AS (
           SELECT ff.mutual_friend_id as mutual_friend_id, COUNT(ff.other_id) as mutual_friends_count, CONCAT_WS(' ', pers.first_name, pers.last_name) as mutual_friend_full_name, pers.avatar as mutual_friend_avatar, acc.username as mutual_friend_username
           FROM friend_friends as ff 
           LEFT JOIN personal as pers ON pers.user_id=ff.mutual_friend_id 
           LEFT JOIN accounts as acc ON acc.id=ff.mutual_friend_id
           WHERE (ff.mutual_friend_id NOT IN (SELECT other_id FROM user_friends)) AND ff.mutual_friend_id NOT IN (SELECT pending_user_id FROM user_friend_requests) GROUP BY ff.mutual_friend_id ORDER BY mutual_friends_count DESC LIMIT :limit 
       ) SELECT COALESCE(JSON_ARRAYAGG(JSON_OBJECT('mutual_friend_id', mf.mutual_friend_id, 'mutual_friends_count', mf.mutual_friends_count, 'mutual_friend_full_name', mf.mutual_friend_full_name, 'mutual_friend_avatar', mf.mutual_friend_avatar, 'mutual_friend_username', mf.mutual_friend_username)), JSON_ARRAY()) as result FROM mutual_friends as mf `
        const [[data]] = await this.pool.query<SuggestedUserRow[]>(query, {userId, limit});
       console.log(data)
        return data ? data.result : []
    }
}