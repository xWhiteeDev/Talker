import type {BlockedAccountShape, BlockedAccountsInsertDTO, IBlockedAccountsRepository, IBlockedAccountsService} from "./types.js";
import type {IFriendshipService} from "../Friendship/types.js";

export class BlockedAccountsService implements IBlockedAccountsService {
    constructor(private repository: IBlockedAccountsRepository, private friendshipService:IFriendshipService) {

    }
    async findAllUsersBlockedByBlocker(blockerId: number): Promise<BlockedAccountShape[] | null> {
        const result = await this.repository.findAllBlockedBy(blockerId);
        return result;
    }
    async isUserBlockedWith(user_one: number, user_two: number): Promise<boolean> {
        const result = await this.repository.isBlockedWith(user_one, user_two);
        return result;
    }
    async insertUserInto(payload: BlockedAccountsInsertDTO): Promise<boolean> {
        const result = await this.repository.insertInto(payload);
        if (result) {
            await this.friendshipService.removeRelation(payload.blocker_id,payload.to_block_id)
        }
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