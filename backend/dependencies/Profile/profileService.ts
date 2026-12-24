import type {AccountService} from '../Account/accountService.js';
import type {BlockedAccountsService} from '../BlockedAccounts/BlockedAccountsService.js';
import type {friendshipService} from '../Friendship/friendshipService.js';
import type {PersonalService} from '../Personal/PersonalService.js';
import type {PostService} from '../Post/postService.js';
import type {Post} from '../Post/types.js';
import type {IProfileService, ProfileFriendShape, ProfileHeaderData, ProfileInfoData} from './types.js';
import {isNumberCorrect} from "../../helpers/char.js";

class ProfileService implements IProfileService {
  constructor(
    private accountService: AccountService,
    private postService: PostService,
    private friendshipsService: friendshipService,
    private personalService: PersonalService,
    private blockedService: BlockedAccountsService
  ) { }
  async getHeader(userId: number, profileId: number): Promise<ProfileHeaderData | null> {
    const isIdentifiersValid = (isNumberCorrect(userId) && isNumberCorrect(profileId))
    if (!isIdentifiersValid) return null
    const isUserBlocked = await this.blockedService.isUserBlockedWith(profileId, userId);
    if (isUserBlocked) return null;
    const personal = await this.personalService.getPersonal(profileId);
    const account = await this.accountService.findUserById(profileId);
    if (!personal || !account) return null;
    return {full_name: personal.first_name + ' ' + personal.last_name, username: account.username,avatar:personal.avatar,profile_background:personal.profile_background};
  }
  async getInfo(userId: number, profileId: number): Promise<ProfileInfoData | null> {
    const isIdentifiersValid = (isNumberCorrect(userId) && isNumberCorrect(profileId))
    if (!isIdentifiersValid) return null
    const isUserBlocked = await this.blockedService.isUserBlockedWith(profileId, userId);
    if (isUserBlocked) return null;
    const personal = await this.personalService.getPersonal(profileId);
    if (!personal) return null;
    const account = await this.accountService.findUserById(profileId);
    if (!account) return null;
    const relation = await this.friendshipsService.findRelationBetween(userId, profileId);
    return {
      living_place: personal.living_place,
      birthday: personal.birth_date,
      created_at: account?.created_at ?? null,
      gender: personal.gender,
      isClientProfile: account.id === userId,
      relation: relation
    };
  }
  async getRelatedWithAuthor(userId: number, profileId: number, lastPostId: number | null): Promise<Post[] | null> {
    const isIdentifiersValid = (isNumberCorrect(userId) && isNumberCorrect(profileId))
    if (!isIdentifiersValid) return null
    const isUserBlocked = await this.blockedService.isUserBlockedWith(profileId, userId);
    if (isUserBlocked) return null;
    return await this.postService.getRelatedWithAuthor(userId, profileId, lastPostId);
  }
  async getFriends(userId: number, profileId: number): Promise<ProfileFriendShape[] | null> {
    const isIdentifiersValid = (isNumberCorrect(userId) && isNumberCorrect(profileId))
    if (!isIdentifiersValid) return null
    const isUserBlocked = await this.blockedService.isUserBlockedWith(profileId, userId);
    if (isUserBlocked) return null;
    return await this.friendshipsService.findAllAcceptedRelations(profileId);
  }
}

export {ProfileService};
