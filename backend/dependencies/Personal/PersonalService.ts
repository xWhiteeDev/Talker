import type {TExecutor} from "../../database/helper/transactionRunner.js";
import type {IPersonalRepository, IPersonalService, Personal, PersonalInsertDTO, PersonalUpdateDTO} from "./types.js";
import {isNumberCorrect} from "../../helpers/char.js";

export class PersonalService implements IPersonalService {
    constructor(private repository: IPersonalRepository) {

    }
    async getPersonal(userId: number): Promise<Personal | null> {
        const isNumCorrect = isNumberCorrect(userId);
        if (!isNumCorrect) return null
        const result = await this.repository.getByUserId(userId);
        if (!result) return null;
        return {
            id: result.id,
            user_id: result.user_id,
            first_name: result.first_name,
            last_name: result.last_name,
            birth_date: result.birth_date,
            living_place: result.living_place,
            gender: result.gender,
            avatar: result.avatar,
            profile_background: result.profile_background,
        };
    }
    async insertPersonal(document: PersonalInsertDTO, executor?: TExecutor): Promise<boolean> {
        const isUserIDCorrect = isNumberCorrect(document.user_id);
        if (!isUserIDCorrect) return false
        const isPersonalExist = await this.repository.isAnyExist(document.user_id);
        if (isPersonalExist) {
            return false;
        }
        return await this.repository.insert(document, executor);
    }
    async updatePersonal(userId: number, updateDocument: PersonalUpdateDTO, executor?: TExecutor): Promise<boolean> {
        const isUserIdCorrect = isNumberCorrect(userId)
        if (!isUserIdCorrect) return false
        const isPersonalExist = await this.repository.isAnyExist(userId);
        if (!isPersonalExist) {
            return false;
        }
        return await this.repository.update(userId, updateDocument, executor);
    }
    async deletePersonal(userId: number, executor?: TExecutor): Promise<boolean> {
        const isUserIdCorrect = isNumberCorrect(userId)
        if (!isUserIdCorrect) return false
        const isPersonalExist = await this.repository.isAnyExist(userId);
        if (!isPersonalExist) {
            return false;
        }
        return await this.repository.delete(userId, executor);
    }

}