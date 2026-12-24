import type {TExecutor} from '../../database/helper/transactionRunner.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {
  AcceptedRelationRow, FriendsByBirthday,
  FriendsRelation,
  FriendsRelationInsertDTO,
  FriendsRelationUpdateDTO,
  IFriendshipRepository,
  IFriendshipService, PendingRelation,
} from './types.js';
import {isNumberCorrect} from "../../helpers/char.js";

export class friendshipService implements IFriendshipService {
  constructor(private FriendRepository: IFriendshipRepository) { }
  async findRelationById(id: number): Promise<FriendsRelation | null> {
    const isNumCorrect = isNumberCorrect(id);
    if (!isNumCorrect) return  null
    const existingRelation = await this.FriendRepository.findById(id);
    return existingRelation ?? null;
  }
  async findRelationByUserId(id: number): Promise<FriendsRelation[] | null> {
    const isNumCorrect = isNumberCorrect(id);
    if (!isNumCorrect) return  null
    const existingRelation = await this.FriendRepository.findByUserId(id);
    return existingRelation ?? null;
  }
  async findRelationBetween(userId: number, otherId: number, status?: string): Promise<FriendsRelation | null> {
    const isIdentifiersCorrect = isNumberCorrect(userId) && isNumberCorrect(otherId);
    if (!isIdentifiersCorrect) return null
    const allowedStatuses = ['accepted', 'pending'];
    if (status && !allowedStatuses.includes(status)) {
      return null;
    }
    const existingRelation = await this.FriendRepository.findRelationBetween(userId, otherId, status);
    return existingRelation ?? null;
  }
  async findAllAcceptedRelations(userId: number): Promise<AcceptedRelationRow[] | null> {
    const isNumCorrect = isNumberCorrect(userId);
    if (!isNumCorrect) return null
    const relations = await this.FriendRepository.findAllAcceptedRelations(userId);
    return relations && relations.length > 0 ? relations : null;
  }
  async insertRelation(dto: FriendsRelationInsertDTO, executor?: TExecutor): Promise<boolean> {
    const isIdentifiersCorrect = isNumberCorrect(dto.user_id) && isNumberCorrect(dto.friend_id);
    if (!isIdentifiersCorrect) return false
    if (dto.user_id === dto.friend_id) throw new ErrorHandler('Cannot add yourself as friend', 400);
    const areActuallyInAnyRelation = await this.findRelationBetween(dto.user_id, dto.friend_id);
    if (areActuallyInAnyRelation) throw new ErrorHandler('Relation found with exact user', 400);
    return await this.FriendRepository.insert(dto, executor);
  }
  async updateRelation(userId: number, friendId: number, dto: FriendsRelationUpdateDTO, executor?: TExecutor): Promise<boolean> {
    const isIdentifiersCorrect = isNumberCorrect(userId) && isNumberCorrect(friendId);
    if (!isIdentifiersCorrect) return false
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
    const isIdentifiersCorrect = isNumberCorrect(userId) && isNumberCorrect(otherId);
    if (!isIdentifiersCorrect) return false
    const existingRelation = await this.FriendRepository.findRelationBetween(userId, otherId, 'pending');
    if (!existingRelation) throw new ErrorHandler('Relation not found with exact user', 400);
    if (userId !== existingRelation.friend_id) throw new ErrorHandler('You cannot accept relation offer sent by you', 403);
    return await this.FriendRepository.update(userId, otherId, {status: 'accepted'});
  }
  async removeRelation(userId: number, otherId: number): Promise<boolean> {
    const isIdentifiersCorrect = isNumberCorrect(userId) && isNumberCorrect(otherId);
    if (!isIdentifiersCorrect) return false
    const existingRelation = await this.FriendRepository.findRelationBetween(userId, otherId);
    if (!existingRelation) throw new ErrorHandler('Relation not found with exact user', 400);
    return await this.FriendRepository.delete(userId, otherId);
  }
  async findNearestByBirthday(userId: number): Promise<FriendsByBirthday[]> {
    const isNumCorrect = isNumberCorrect(userId);
    if (!isNumCorrect) return []
    return await this.FriendRepository.findNearestByBirthday(userId);
  }
  async findAllRequests(userId: number): Promise<PendingRelation[]> {
    const isNumCorrect = isNumberCorrect(userId);
    if (!isNumCorrect) return []
    return await this.FriendRepository.findAllRequests(userId);
  }

}
