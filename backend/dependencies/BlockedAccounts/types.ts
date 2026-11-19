import type {RowDataPacket} from "mysql2";

export interface IBlockedAccountsRepository {
    findAllBlockedBy(blockerId: number): Promise<BlockedAccountShape[] | null>;
    isBlockedWith(suspectBlocker: number, userId: number): Promise<boolean>;
    insertInto(payload: BlockedAccountsInsertDTO): Promise<boolean>;
    deleteByBlockerId(blockerId: number, blockedId: number): Promise<boolean>;
    deleteAll(blockerId: number): Promise<boolean>;
}

export interface IBlockedAccountsService{
    findAllUsersBlockedByBlocker(blockerId: number): Promise<BlockedAccountShape[] | null>;
    isUserBlockedWith(suspectBlocker: number, userId: number): Promise<boolean>;
    insertUserInto(payload: BlockedAccountsInsertDTO): Promise<boolean>;
    deleteUserByBlockerId(blockerId: number, blockedId: number): Promise<boolean>;
    deleteAllBlocked(blockerId: number): Promise<boolean>;
}


export interface BlockedAccountShape {
    id: number;
    user_id: number;
    blocked_id: number;
}

export interface BlockedAccountRow extends BlockedAccountShape, RowDataPacket {

};


export interface BlockedAccountsInsertDTO {
    blocker_id: number;
    to_block_id: number;
}