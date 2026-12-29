import type {
    CalendarEventInsertDTO,
    CalendarEventItem, CalendarEvents,
    CalendarEventUpdateDTO,
    ICalendarEventRepository,
    ICalendarEventService
} from "./types.js";
import type {TransactionRunner} from "../../database/helper/transactionRunner.js";
import {isNumberCorrect} from "../../helpers/char.js";

export class CalendarEventsService implements ICalendarEventService {
    private allowedColumns:(keyof CalendarEventInsertDTO)[] = ['name', 'created_by', 'date'];
    constructor (private repository:ICalendarEventRepository,private runner:TransactionRunner) {
    }
    async deleteAllClientEvents(clientID: number): Promise<boolean> {
        const isIdentifierValid = isNumberCorrect(clientID)
        if (!isIdentifierValid) return false
        return await this.repository.deleteAllClientEvents(clientID);
    }
    async deleteByID(userId:number,id: number): Promise<boolean> {
        const isArgumentsValid = (isNumberCorrect(userId) && isNumberCorrect(id))
        if (!isArgumentsValid) return false
        return await this.repository.deleteByID(userId,id);
    }
    async findEventById(id: number): Promise<CalendarEventItem | undefined> {
        const isIdentifierValid = isNumberCorrect(id);
        if (!isIdentifierValid) return undefined;
        return await this.repository.findById(id);
    }

    async findEventsHostedByFriends(clientID: number): Promise<CalendarEvents | undefined> {
        const isIdentifierValid = isNumberCorrect(clientID);
        if (!isIdentifierValid) return undefined;
        return await this.repository.findHostedByFriends(clientID)
    }

    async insertEvent(dto: CalendarEventInsertDTO): Promise<CalendarEventItem | undefined> {
        let key: keyof CalendarEventInsertDTO;
        for (key in dto ) {
            if (!this.allowedColumns.includes(key)) {
                return
            }
            const value = dto[key];
            if (typeof value === "undefined" || value === null) return undefined
        }
        const resultID = await this.runner.run(async (connection)=> await this.repository.insert(dto, connection))
        return resultID ? await this.repository.findById(resultID) : undefined
    }

    async updateEvent(userId:number,id:number,dto: CalendarEventUpdateDTO): Promise<boolean> {
        const isArgumentsValid = (isNumberCorrect(userId) && isNumberCorrect(id));
        if (!isArgumentsValid) return  false
        let key: keyof CalendarEventUpdateDTO;
        for (key in dto) {
            if (!this.allowedColumns.includes(key)){
                return false;
            }
            const value = dto[key];
           if (typeof value === 'undefined' || value == null) return false;
        }
        return await this.repository.update(userId,id,dto);
    }

}