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
    async isBlockedWith(suspectBlocker: number, userId: number): Promise<boolean> {
        const query: string = 'SELECT 1 FROM blocked_accounts WHERE user_id=:suspectBlocker AND blocked_id=:userId LIMIT 1 ';
        const [[result]] = await this.dbPool.query<RowDataPacket[]>(query, {suspectBlocker, userId});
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