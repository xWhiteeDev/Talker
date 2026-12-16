import type {TExecutor} from '../../database/helper/transactionRunner.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {
  AcceptedRelationRow,
  FriendsRelation,
  FriendsRelationInsertDTO,
  FriendsRelationUpdateDTO,
  IFriendshipRepository,
  IFriendshipService, PendingRelation,
} from './types.js';

export class friendshipService implements IFriendshipService {
  constructor(private FriendRepository: IFriendshipRepository) { }
  async findRelationById(id: number): Promise<FriendsRelation | null> {
    const existingRelation = await this.FriendRepository.findById(id);
    return existingRelation ?? null;
  }
  async findRelationByUserId(id: number): Promise<FriendsRelation[] | null> {
    const existingRelation = await this.FriendRepository.findByUserId(id);
    return existingRelation ?? null;
  }
  async findRelationBetween(userId: number, otherId: number, status?: string): Promise<FriendsRelation | null> {
    const allowedStatuses = ['accepted', 'pending'];
    if (status && !allowedStatuses.includes(status)) {
      return null;
    }
    const existingRelation = await this.FriendRepository.findRelationBetween(userId, otherId, status);
    return existingRelation ?? null;
  }
  async findAllAcceptedRelations(userId: number): Promise<AcceptedRelationRow[] | null> {
    const relations = await this.FriendRepository.findAllAcceptedRelations(userId);
    return relations && relations.length > 0 ? relations : null;
  }
  async insertRelation(dto: FriendsRelationInsertDTO, executor?: TExecutor): Promise<boolean> {
    if (dto.user_id === dto.friend_id) throw new ErrorHandler('Cannot add yourself as friend', 400);

    const existingRelation = await this.FriendRepository.findRelationBetween(dto.user_id, dto.friend_id);
    if (existingRelation) throw new ErrorHandler('Relation found with exact user', 400);
    return await this.FriendRepository.insert(dto, executor);
  }
  async updateRelation(userId: number, friendId: number, dto: FriendsRelationUpdateDTO, executor?: TExecutor): Promise<boolean> {
    const allowedStatuses = ['accepted', 'pending'];
    if (dto.status && !allowedStatuses.includes(dto.status)) {
      return false;
    }
    const existingRelation = await this.FriendRepository.findRelationBetween(userId, friendId);
    if (!existingRelation) throw new ErrorHandler('Relation not found with exact user', 400);
    if (existingRelation.user_id === userId) throw new ErrorHandler('Cannot accept yourself', 403);
    return await this.FriendRepository.update(userId, friendId, dto, executor);
  }
  async acceptRelation(userId: number, otherId: number): Promise<boolean> {
    const existingRelation = await this.FriendRepository.findRelationBetween(userId, otherId, 'pending');
    if (!existingRelation) throw new ErrorHandler('Relation not found with exact user', 400);
    if (userId !== existingRelation.friend_id) throw new ErrorHandler('You cannot accept relation offer sent by you', 403);
    return await this.FriendRepository.update(userId, otherId, {status: 'accepted'});
  }
  async removeRelation(userId: number, otherId: number): Promise<boolean> {
    const existingRelation = await this.FriendRepository.findRelationBetween(userId, otherId);
    if (!existingRelation) throw new ErrorHandler('Relation not found with exact user', 400);
    return await this.FriendRepository.delete(userId, otherId);
  }
  async findNearestByBirthday(userId: number): Promise<any> {
    return await this.FriendRepository.findNearestByBirthday(userId);
  }
  async findAllRequests(userId: number): Promise<PendingRelation[]> {
    return await this.FriendRepository.findAllRequests(userId);
  }

}
