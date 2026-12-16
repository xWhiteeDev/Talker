import type {Request, Response, NextFunction} from 'express';
import type {Post} from '../Post/types.js';
import type {FriendsRelation} from '../Friendship/types.js';
interface IProfileService {
  getRelatedWithAuthor(userId: number, profileId: number, lastPostId: number | null): Promise<Post[] | null>;
  getFriends(userId: number, profileId: number): Promise<ProfileFriendsData[] | null>;
  getHeader(userId: number, profileId: number): Promise<ProfileHeaderData | null>;
  getInfo(userId: number, profileId: number): Promise<ProfileInfoData | null>;
}
interface IProfileController {
  getRelatedWithAuthor(req: Request, res: Response, next: NextFunction): Promise<boolean>;
  getFriends(req: Request, res: Response, next: NextFunction): Promise<boolean>;
  getHeader(req: Request, res: Response, next: NextFunction): Promise<boolean>;
  getInfo(req: Request, res: Response, next: NextFunction): Promise<boolean>;

}




interface ProfileHeaderData {
  full_name: string;
  username: string;
  avatar:string | null;
  profile_background:string | null;
  description?: string;
  role?: string;
}
export interface ProfileInfoData {
  living_place?: string | null;
  gender?: string | null;
  birthday?: string | null;
  created_at?: string | null;
  isClientProfile: boolean;
  relation: FriendsRelation | null;
}

export interface ProfileFriendsData {
  full_name: string;
  id: number;
}

export interface ProfileFriendShape {
  full_name: string;
  id: number;
}


export type {IProfileService, IProfileController, ProfileHeaderData};
