import type {BlockedAccountShape, BlockedAccountsInsertDTO, IBlockedAccountsRepository, IBlockedAccountsService} from "./types.js";

export class BlockedAccountsService implements IBlockedAccountsService {
    constructor(private repository: IBlockedAccountsRepository) {

    }
    async findAllUsersBlockedByBlocker(blockerId: number): Promise<BlockedAccountShape[] | null> {
        const result = await this.repository.findAllBlockedBy(blockerId);
        return result;
    }
    async isUserBlockedWith(suspectBlocker: number, userId: number): Promise<boolean> {
        const result = await this.repository.isBlockedWith(suspectBlocker, userId);
        return result;
    }
    async insertUserInto(payload: BlockedAccountsInsertDTO): Promise<boolean> {
        const result = await this.repository.insertInto(payload);
        return result;
    }
    async deleteUserByBlockerId(blockerId: number, blockedId: number): Promise<boolean> {
        const result = await this.repository.deleteByBlockerId(blockerId, blockedId);
        return result;
    }
    async deleteAllBlocked(blockerId: number): Promise<boolean> {
        const result = await this.repository.deleteAll(blockerId);
        return result;
    }

}