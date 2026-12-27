import type {ActiveFriend, ActiveFriendRow, IActiveFriendsRepository} from "./types.js";
import type {Pool} from 'mysql2/promise'
export class ActiveFriendsRepository implements IActiveFriendsRepository {
    constructor (private readonly pool:Pool) {
    }
    async findOnline(userId: number): Promise<ActiveFriend[]> {
        const query:string = `WITH friend_ids AS (
            SELECT f.friend_id as other_friend_id FROM friendships as f WHERE  f.status='accepted' AND f.user_id=:userId 
        ),
        user_ids AS (
           SELECT f.user_id as other_friend_id FROM friendships as f WHERE  f.status='accepted' AND f.friend_id=:userId
        ),
        unified_friend_ids AS (
            SELECT other_friend_id FROM friend_ids
                                   UNION ALL
            SELECT other_friend_id FROM user_ids
        ),
        online_friends AS (
            SELECT a.id as friend_id, a.username  FROM accounts as a INNER JOIN unified_friend_ids as uf ON uf.other_friend_id=a.id WHERE a.is_online=TRUE
        ) SELECT online_friend.friend_id as active_friend_id, online_friend.username as active_friend_username , CONCAT_WS(' ', pers.first_name,pers.last_name) as active_friend_full_name, pers.avatar as active_friend_avatar FROM online_friends as online_friend INNER JOIN personal as pers ON pers.user_id=online_friend.friend_id`
        const [result] = await this.pool.query<ActiveFriendRow[]>(query, {userId});
        return result.length > 0 ? result as ActiveFriend[] : []
    }
}