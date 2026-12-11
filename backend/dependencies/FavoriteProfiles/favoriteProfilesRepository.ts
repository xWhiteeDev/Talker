import type {FavoriteProfilesInsertDTO, FavoriteProfileRow, IFavoriteProfilesRepository} from "./types.js";
import type {Pool, ResultSetHeader} from "mysql2/promise";

export class FavoriteProfilesRepository implements IFavoriteProfilesRepository {
    constructor (private readonly dbPool:Pool) {}
    async delete(userID: number,targetId:number): Promise<boolean> {
        const query = 'DELETE FROM favorite_profiles WHERE user_id=:userID AND favorite_id=:targetId';
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, {userID,targetId});
        return result.affectedRows > 0
    }

    async findByUserID(userID: number, limit = 1): Promise<FavoriteProfileRow[]> {
        const query = 'DELETE FROM favorite_profiles WHERE user_id=:userID LIMIT :limit';
        const [result] = await this.dbPool.query<FavoriteProfileRow[]>(query, {userID,limit})
        return result
    }

    async insert(dto: FavoriteProfilesInsertDTO): Promise<boolean> {
        const query = 'INSERT INTO favorite_profiles (user_id,favorite_id) VALUES(:user_id, favorite_id)';
        const [result] = await this.dbPool.execute<ResultSetHeader>(query,{...dto});
        return result.affectedRows > 0
    }

}