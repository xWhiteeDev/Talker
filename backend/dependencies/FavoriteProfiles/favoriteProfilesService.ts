import type {
    FavoriteProfile, FavoriteProfileDTO, FavoriteProfileRow,
    IFavoriteProfilesRepository, IFavoriteProfilesService
} from "./types.js";
import {isNumberCorrect} from "../../helpers/char.js";
import type {IBlockedAccountsService} from "../BlockedAccounts/types.js";

export class FavoriteProfilesService implements IFavoriteProfilesService {
    constructor (private readonly favoriteProfilesRepository: IFavoriteProfilesRepository, private readonly blockedAccountsService:IBlockedAccountsService) {

    }
    async findByID(rowId: number): Promise<FavoriteProfileRow | undefined> {
        const isIDValid = isNumberCorrect(rowId)
        if (!isIDValid) return
       return await this.favoriteProfilesRepository.findByID(rowId)
    }
    async delete(dto:FavoriteProfileDTO): Promise<number | undefined> {
        const isArgumentsValid = (isNumberCorrect(dto.client_id) && isNumberCorrect(dto.favorite_user_id))
        const isRecordExists = this.favoriteProfilesRepository.findRecord(dto.client_id, dto.favorite_user_id)
        if (!isRecordExists || !isArgumentsValid) return;
        return await this.favoriteProfilesRepository.delete(dto);
    }

    async findByUserID(userID: number, limit: number): Promise<FavoriteProfileRow[]> {
        const isArgumentsValid = (isNumberCorrect(userID) && isNumberCorrect(limit))
        if (!isArgumentsValid) return []

       return await this.favoriteProfilesRepository.findByUserID(userID, limit);
    }

    async findRecord(userID:number,favoriteUserID:number) {
        const isArgumentsValid = (isNumberCorrect(userID) && isNumberCorrect(favoriteUserID))
        if (!isArgumentsValid) return undefined
        return await this.favoriteProfilesRepository.findRecord(userID, favoriteUserID);
    }

    async insert(dto: FavoriteProfileDTO): Promise<FavoriteProfile | undefined> {
        const isArgumentsValid = (isNumberCorrect(dto.client_id) && isNumberCorrect(dto.favorite_user_id))
        const isFavoriteProfileBlocked = await this.blockedAccountsService.isUserBlockedWith(dto.client_id, dto.favorite_user_id);
        if (!isArgumentsValid || isFavoriteProfileBlocked) return
        const insertedID = await this.favoriteProfilesRepository.insert(dto);
        if (insertedID === undefined || !isNumberCorrect(insertedID)) return undefined
        return await this.favoriteProfilesRepository.findByID(insertedID)
    }
}