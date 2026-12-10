import type {IShortcutsService} from "./types.js";
import type {IFriendshipService} from "../Friendship/types.js";

export class ShortcutsService implements IShortcutsService {
    constructor (private readonly friendsService:IFriendshipService) {}
    async reload(clientID:number):Promise<any> {
        const birthdays = await this.friendsService.findNearestByBirthday(clientID);
        const friendRequests = await this.friendsService.findAllRequests(clientID);
        return {
            birthdays: birthdays,
            requests: friendRequests,
        }
    }

}