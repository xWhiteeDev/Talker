import type {TExecutor} from "../../database/helper/transactionRunner.js";
import type {Personal, PersonalInsertDTO, IPersonalRepository, IPersonalService, PersonalUpdateDTO} from "./types.js";

export class PersonalService implements IPersonalService {
    constructor(private repository: IPersonalRepository) {

    }
    async getPersonal(userId: number): Promise<Personal | null> {
        const result = await this.repository.getByUserId(userId);
        if (!result) return null;
        const personal: Personal = {
            id: result.id,
            user_id: result.user_id,
            first_name: result.first_name,
            last_name: result.last_name,
            birth_date: result.birth_date,
            living_place: result.living_place,
            gender: result.gender,
            avatar: result.avatar
        };
        return personal;
    }
    async insertPersonal(document: PersonalInsertDTO, executor?: TExecutor): Promise<boolean> {
        const isPersonalExist = await this.repository.isAnyExist(document.user_id);
        if (isPersonalExist) {
            return false;
        }
        const insertingResult = await this.repository.insert(document, executor);
        return insertingResult;
    }
    async updatePersonal(userId: number, updateDocument: PersonalUpdateDTO, executor?: TExecutor): Promise<boolean> {
        const isPersonalExist = await this.repository.isAnyExist(userId);
        if (!isPersonalExist) {
            return false;
        }
        const updateResult = await this.repository.update(userId, updateDocument, executor);
        return updateResult;
    }
    async deletePersonal(userId: number, executor?: TExecutor): Promise<boolean> {
        const isPersonalExist = await this.repository.isAnyExist(userId);
        if (!isPersonalExist) {
            return false;
        }
        const deletingResult = await this.repository.delete(userId, executor);
        return deletingResult;
    }

}