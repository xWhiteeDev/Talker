import type { Request, Response, NextFunction } from 'express';
import type { AcceptedRelationRow } from '../Friendship/types.js';
interface IProfileService {
  get(userId: number, requestedId: number): Promise<Profile>;
}
interface IProfileController {
  getUser(req: Request, res: Response, next: NextFunction): Promise<boolean>;
}
interface Profile {
  full_name: string;
  birth_date: string;
  created_at: string;
  description: string;
  content: any; //ANY REMOVE
  relation?: ProfileRelation | null;
  friends: AcceptedRelationRow[] | null;
}
interface ProfileBody {
  id: number;
}

interface ProfileRelation {
  status: null | 'pending' | 'accepted';
  creator: number;
}
export type { IProfileService, IProfileController, Profile, ProfileBody };
