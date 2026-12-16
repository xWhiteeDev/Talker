import type { NextFunction, Response, Request } from 'express';
import type { RowDataPacket } from 'mysql2';
import type {TExecutor} from '../../database/helper/transactionRunner.js';

export interface IFriendshipRepository {
  findById(id: number): Promise<FriendsRelation | undefined>;
  findByUserId(userId: number): Promise<FriendsRelation[] | undefined>;
  insert(dto: FriendsRelationInsertDTO, executor?:TExecutor): Promise<boolean>;
  update(userId: number, otherId: number, dto: FriendsRelationUpdateDTO, executor?:TExecutor): Promise<boolean>;
  delete(userId: number, otherId: number, executor?:TExecutor): Promise<boolean>;
  findRelationBetween(userId: number, otherId: number, status?: string): Promise<FriendsRelation | undefined>;
  findAllAcceptedRelations(requestedId: number): Promise<AcceptedRelationRow[] | undefined>;
  findNearestByBirthday(userId: number): Promise<FriendsByBirthday[]>
  findAllRequests(userId:number):Promise<PendingRelation[]>

}
export interface IFriendshipService {
  findRelationById(id: number): Promise<FriendsRelation  | null>;
  findRelationByUserId(id: number): Promise<FriendsRelation[]  | null>;
  findRelationBetween(userId: number, otherId: number, status?: string): Promise<FriendsRelation | null>;
  findAllAcceptedRelations(userId: number): Promise<AcceptedRelationRow[] | null>;
  insertRelation(dto: FriendsRelationInsertDTO, executor?:TExecutor): Promise<boolean>;
  updateRelation(userId: number, otherId: number, dto: FriendsRelationUpdateDTO, executor:TExecutor): Promise<boolean>;
  removeRelation(userId: number, otherId: number): Promise<boolean>;
  acceptRelation(userId: number, otherId: number): Promise<boolean>;
  findNearestByBirthday(userId: number): Promise<FriendsByBirthday[]>
  findAllRequests(userId:number):Promise<PendingRelation[]>

}

export interface IFriendshipController {
  areInRelation(req: Request, res: Response, next: NextFunction): Promise<boolean>;
  setRelation(req: Request, res: Response, next: NextFunction): Promise<boolean>;
  removeRelation(req: Request, res: Response, next: NextFunction): Promise<boolean>;
  acceptRelation(req: Request, res: Response, next: NextFunction): Promise<boolean>;
}

export interface FriendsRelation {
  id: number;
  user_id: number;
  friend_id: number;
  status: FriendsRelationStatus;
  created_at: string;
}

export interface FriendsByBirthday {
  id:number;
  birth_Date:string;
  full_name:string
}

export interface FriendsRelationRow extends FriendsRelation, RowDataPacket {}

export interface FriendsRelationInsertDTO {
  user_id: number;
  friend_id: number;
  status: FriendsRelationStatus;
}

export interface FriendsRelationUpdateDTO extends Pick<FriendsRelationInsertDTO, 'status'> {}

export type FriendsRelationStatus = 'pending' | 'accepted';
export interface AcceptedRelationRow extends RowDataPacket {
  other_user_id: number;
  full_name: string;
  id: number;
}

export interface PendingRelation {
  id:number;
  created_at:string;
  full_name:string
}

export interface PendingRelationRow  extends RowDataPacket {}