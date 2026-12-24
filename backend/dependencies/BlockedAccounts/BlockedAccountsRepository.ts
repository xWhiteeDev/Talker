import type {RowDataPacket, Pool, ResultSetHeader} from "mysql2/promise";
import type {BlockedAccountRow, BlockedAccountShape, BlockedAccountsInsertDTO, IBlockedAccountsRepository} from "./types.js";


export class BlockedAccountsRepository implements IBlockedAccountsRepository {
    constructor(private dbPool: Pool) {

    }
    async findAllBlockedBy(blockerId: number): Promise<BlockedAccountShape[] | null> {
        const query: string = 'SELECT * FROM blocked_accounts WHERE blocker_id=:blockerId ';
        const [result] = await this.dbPool.query<BlockedAccountRow[]>(query, {blockerId});
        return result.length > 0 ? result : null;
    }
    async isBlockedWith(user_one:number, user_two:number): Promise<boolean> {
        const query: string = 'SELECT 1 FROM blocked_accounts WHERE ((user_id=:user_one AND blocked_id=:user_two) OR (user_id=:user_two AND blocked_id=:user_one)) LIMIT 1 ';
        const [[result]] = await this.dbPool.query<RowDataPacket[]>(query, {user_one, user_two});
        return !!result;
    }
    async insertInto(payload: BlockedAccountsInsertDTO): Promise<boolean> {
        const query: string = 'INSERT INTO blocked_accounts (user_id, blocked_id) VALUES (:suspectBlocker, :userId)';
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, {...payload});
        return result.affectedRows > 0;
    }
    async deleteByBlockerId(blockerId: number, blockedId: number): Promise<boolean> {
        const query: string = 'DELETE FROM blocked_accounts WHERE user_id=:blockerId AND blocked_id=:blockedId LIMIT 1';
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, {blockerId, blockedId});
        return result.affectedRows > 0;
    }
    async deleteAll(blockerId: number): Promise<boolean> {
        const query: string = 'DELETE FROM blocked_accounts WHERE user_id=:blockerId';
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, {blockerId});
        return result.affectedRows > 0;
    }


}