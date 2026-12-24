import type {Pool} from "mysql2/promise";
import type {ISearchRepository, SearchResult, SearchResultRow} from "./types.js";

export class SearchRepository implements ISearchRepository {
    constructor(private dbPool: Pool) {

    }
    async get(userId:number,searchText: string, limit = 5): Promise<SearchResult[]> {
        const pattern = `%${searchText.trim().replace(/[\\%_]/g, '\\$&')}%`;
        const query = `WITH user_blocked_accounts AS (
            SELECT (CASE WHEN ba.user_id=:userId THEN ba.blocked_id ELSE ba.user_id END) as blocked_user_id FROM blocked_accounts as ba WHERE ba.user_id=:userId OR ba.blocked_id=:userId
        )
            SELECT p.user_id as id, CONCAT_WS(" ",p.first_name,p.last_name) as full_name, p.avatar, 'people' as type FROM personal as p WHERE p.user_id <> :userId AND CONCAT_WS(" ",p.first_name,p.last_name) LIKE :pattern AND NOT (EXISTS(SELECT uba.blocked_user_id FROM user_blocked_accounts as uba WHERE uba.blocked_user_id=p.user_id))  ORDER BY first_name, last_name LIMIT :limit`;
        const [result] = await this.dbPool.query<SearchResultRow[]>(query, {userId,pattern, limit});
        return result;
    }
}
