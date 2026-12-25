import type {ISuggestedUsersRepository, ISuggestedUsersService, SuggestedUser} from "./types.js";

export class SuggestedUsersService implements  ISuggestedUsersService {
    constructor(private readonly suggestedUsersRepository:ISuggestedUsersRepository) {
    }
    async findSuggested(userId: number, limit: number = 10): Promise<SuggestedUser[]> {
        return await this.suggestedUsersRepository.findSuggested(userId, limit)
    }

}