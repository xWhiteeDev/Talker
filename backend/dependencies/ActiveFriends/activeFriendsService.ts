import type {IActiveFriendsService, IActiveFriendsRepository, ActiveFriend} from "./types.js";
import {isNumberCorrect} from '../../helpers/char.js'

export class ActiveFriendsService implements  IActiveFriendsService {
    constructor (private readonly activeFriendsRepository:IActiveFriendsRepository) {
    }
    async findOnline(userId: number): Promise<ActiveFriend[]> {
       const isUserIdCorrect = isNumberCorrect(userId);
       if (!isUserIdCorrect) return [];
       return await this.activeFriendsRepository.findOnline(userId);
    }
}