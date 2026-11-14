import type {Pool} from "mysql2/promise";
import type {ISearchRepository, SearchResult, SearchResultRow} from "./types.js";

export class SearchRepository implements ISearchRepository {
    constructor(private dbPool: Pool) {

    }
    async get(searchText: string, limit = 5): Promise<SearchResult[]> {
        // Escape LIKE wildcards typed by the user, so only the surrounding % act as wildcards.
        const pattern = `%${searchText.trim().replace(/[\\%_]/g, '\\$&')}%`;
        const query = `SELECT user_id as id, CONCAT_WS(" ",first_name,last_name) as full_name, avatar, 'people' as type FROM personal WHERE CONCAT_WS(" ",first_name,last_name) LIKE :pattern ORDER BY first_name, last_name LIMIT :limit`;
        const [result] = await this.dbPool.query<SearchResultRow[]>(query, {pattern, limit});
        return result;
    }
}
