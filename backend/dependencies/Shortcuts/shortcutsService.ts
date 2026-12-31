import type {IShortcutsService, ShortcutsPayload} from "./types.js";
import type {IFriendshipService} from "../Friendship/types.js";
import type {FavoriteProfileRow, IFavoriteProfilesService} from "../FavoriteProfiles/types.js";
import {isNumberCorrect} from "../../helpers/char.js";

export class ShortcutsService implements IShortcutsService {
    constructor (private readonly friendsService:IFriendshipService, private readonly favoriteProfilesService:IFavoriteProfilesService) {}
    async reload(clientID:number):Promise<ShortcutsPayload | undefined> {
        const isIdCorrect = isNumberCorrect(clientID)
        if (!isIdCorrect) return;
        const birthdays = await this.friendsService.findNearestByBirthday(clientID);
        const friendRequests = await this.friendsService.findAllRequests(clientID);
        return {
            birthdays: birthdays,
            requests: friendRequests,
        }
    }
    async getFavoriteProfile(clientID:number):Promise<FavoriteProfileRow[]> {
        const isIdCorrect = isNumberCorrect(clientID)
        if (!isIdCorrect) return []
        return await this.favoriteProfilesService.findByUserID(clientID, 3)
    }
}