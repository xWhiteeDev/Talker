import type {
    FavoriteProfileRow,
    IFavoriteProfilesRepository,
    FavoriteProfileDTO
} from "./types.js";
import type {Pool, ResultSetHeader} from "mysql2/promise";

export class FavoriteProfilesRepository implements IFavoriteProfilesRepository {
    constructor (private readonly dbPool:Pool) {}
    async delete(dto:FavoriteProfileDTO): Promise<number | undefined> {
        const query = 'DELETE FROM favorite_profiles WHERE user_id=:client_id AND favorite_id=:favorite_user_id';
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, {...dto});
        return result.affectedRows > 0 ? dto.favorite_user_id : undefined
    }

    async findRecord(userID:number,favoriteUserID:number):Promise<FavoriteProfileRow | undefined> {
        const query = 'SELECT CONCAT_WS(" ", pers.first_name, pers.last_name ) as favorite_user_full_name, pers.user_id as favorite_user_id, pers.avatar as favorite_user_avatar  FROM favorite_profiles as fp LEFT JOIN personal as pers ON pers.user_id = fp.favorite_id  WHERE fp.user_id=:userID AND fp.favorite_id=:favoriteUserID AND NOT EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ba.blocked_id=:favoriteUserID AND ba.user_id=:userID) ';
        const [[result]] = await this.dbPool.query<FavoriteProfileRow[]>(query, {userID,favoriteUserID})
        return result ?? undefined
    }

    async findByID(rowId:number):Promise<FavoriteProfileRow | undefined> {
        const query = 'SELECT CONCAT_WS(" ", pers.first_name, pers.last_name ) as favorite_user_full_name, pers.user_id as favorite_user_id, pers.avatar as favorite_user_avatar  FROM favorite_profiles as fp LEFT JOIN personal as pers ON pers.user_id = fp.favorite_id  WHERE fp.id=:rowId';
        const [[result]] = await this.dbPool.query<FavoriteProfileRow[]>(query, {rowId})
        return result ?? undefined
    }

    async findByUserID(userID: number, limit = 1): Promise<FavoriteProfileRow[]> {
        const query = 'SELECT CONCAT_WS(" ", pers.first_name, pers.last_name) as favorite_user_full_name, pers.user_id as favorite_user_id, pers.avatar as favorite_user_avatar  FROM favorite_profiles as fp LEFT JOIN personal as pers ON pers.user_id = fp.favorite_id  WHERE fp.user_id=:userID';
        const [result] = await this.dbPool.query<FavoriteProfileRow[]>(query, {userID,limit})
        return result
    }

    async insert(dto: FavoriteProfileDTO): Promise<number | undefined> {
        const query = 'INSERT INTO favorite_profiles (user_id,favorite_id) VALUES(:client_id, :favorite_user_id)';
        const [result] = await this.dbPool.execute<ResultSetHeader>(query,{...dto});
        return result.insertId
    }

}