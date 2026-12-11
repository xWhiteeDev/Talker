import type {FavoriteProfileRow, FavoriteProfilesInsertDTO, IFavoriteProfilesService} from "./types.js";

export class FavoriteProfilesService implements IFavoriteProfilesService {
    constructor (private readonly favoriteProfilesRepository: IFavoriteProfilesService) {

    }
    async delete(userID: number,targetId:number): Promise<boolean> {
        if ((userID == undefined || userID < 0 || isNaN(userID) ) || (isNaN(targetId) || targetId < 0)) {
            return false
        }
        return await this.favoriteProfilesRepository.delete(userID,targetId);
    }

    async findByUserID(userID: number, limit: number): Promise<FavoriteProfileRow[]> {
       if (userID == undefined || typeof userID !== 'number' || isNaN(userID) || limit < 1 || isNaN(limit)) {
           return []
       }
       return await this.favoriteProfilesRepository.findByUserID(userID, limit);
    }

    async insert(dto: FavoriteProfilesInsertDTO): Promise<boolean> {
        if ((dto.user_id == undefined || typeof dto.user_id !== 'number' || isNaN(dto.user_id)) || (dto.favorite_id == undefined || typeof dto.favorite_id !== 'number' || isNaN(dto.favorite_id))) {
            return false
        }
        return await this.favoriteProfilesRepository.insert(dto);
    }
}