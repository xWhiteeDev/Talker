import {type ResultSetHeader, type Pool} from "mysql2/promise";
import type {PersonalInsertDTO, IPersonalRepository, PersonalRow, PersonalUpdateDTO} from "./types.js";

export class PersonalRepository implements IPersonalRepository {
    constructor(private db: Pool) { }
    async getByUserId(userId: number): Promise<PersonalRow | null> {
        const query = 'SELECT * FROM personal WHERE user_id=:userId';
        const [[result]] = await this.db.query<PersonalRow[]>(query, {userId});
        return result ?? null;
    }
    async insert(document: PersonalInsertDTO, executor: Pool = this.db): Promise<boolean> {
        const query: string = 'INSERT INTO personal (user_id,first_name,last_name,birth_date,living_place,gender) VALUES (:user_id,:first_name,:last_name,:birth_date,:living_place,:gender)';
        const [result] = await executor.execute<ResultSetHeader>(query, {...document});
        return result.affectedRows > 0;
    }
    async update(userId: number, updateDocument: PersonalUpdateDTO, executor: Pool = this.db): Promise<boolean> {
        const allowedKeys: (keyof PersonalUpdateDTO)[] = ['birth_date', 'first_name', 'last_name', 'living_place', 'gender'] as const;
        let key: keyof PersonalUpdateDTO;
        const queryKeys: string[] = [];
        const params: Record<string, unknown> = {userId: userId};
        for (key in updateDocument) {
            if (!allowedKeys.includes(key)) continue;
            queryKeys.push(`${key}=:${key}`);
            params[key] = updateDocument[key];
        }
        if (queryKeys.length === 0) return false;
        const fullQuery = queryKeys.join(',');
        const query = `UPDATE personal SET ${fullQuery} WHERE user_id=:userId`;
        const [result] = await executor.execute<ResultSetHeader>(query, {...params as any});
        return result.affectedRows > 0;
    }
    async isAnyExist(userId: number): Promise<boolean> {
        const query: string = 'SELECT 1 FROM personal WHERE user_id=:userId';
        const [result] = await this.db.query<PersonalRow[]>(query, {userId});
        return result.length > 0;
    }
    async delete(userId: number, executor: Pool = this.db): Promise<boolean> {
        const query: string = 'DELETE  FROM personal WHERE user_id=:userId';
        const [result] = await executor.query(query, {userId});
        return !!result;
    }

}