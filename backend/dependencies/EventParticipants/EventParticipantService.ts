import type {
    EventParticipant,
    EventParticipantInsertDTO,
    IEventParticipantRepository,
    IEventParticipantService, TEventParticipantStatus
} from "./types.js";
import type {CalendarEventItem, ICalendarEventService} from "../CalendarEvents/types.js";
import {ErrorHandler} from "../../handlers/errorHandler.js";




const isNumberCorrect = (num:number) => num > 0 && !isNaN(num)

export class EventParticipantService implements IEventParticipantService {
    private allowedStatuses: TEventParticipantStatus[] = ['accepted', 'rejected', 'awaiting']

    constructor(private repository: IEventParticipantRepository, private eventService: ICalendarEventService) {

    }



    async findParticipantRows(participant_id: number, status: TEventParticipantStatus): Promise<EventParticipant[]> {
        if (!isNumberCorrect(participant_id) || !this.allowedStatuses.includes(status)) return [];
        // @ts-ignore
        return await this.repository.findParticipantRows(participant_id, status)
    }

    async deleteParticipant(participant_id: number, event_id: number): Promise<boolean> {
        if (!isNumberCorrect(participant_id) || !isNumberCorrect(event_id)) return false
        return await this.repository.deleteParticipant(participant_id, event_id);
    }

    async isParticipantInEvent(participant_id: number, event_id: number): Promise<boolean> {
        if (!isNumberCorrect(participant_id) || !isNumberCorrect(event_id)) return false
        return await this.repository.isParticipantInEvent(participant_id, event_id)
    }

    async findById(id: number): Promise<EventParticipant[]> {
        if (!isNumberCorrect(id)) return []
        return await this.repository.findById(id)
    }

    async findByStatusInEvent(event_id: number, status: TEventParticipantStatus): Promise<EventParticipant[]> {
        if (!isNumberCorrect(event_id) || !this.allowedStatuses.includes(status)) return []
        // @ts-ignore
        return await this.repository.findByStatusInEvent(event_id, status)
    }

    async findParticipant(participant_id: number, event_id: number): Promise<EventParticipant[]> {
        if (!isNumberCorrect(participant_id) || !isNumberCorrect(event_id)) return []
        return await this.repository.findParticipant(participant_id, event_id)
    }

    async insertParticipant(dto: EventParticipantInsertDTO): Promise<boolean> {
        const isExist = await this.isParticipantInEvent(dto.participant_id, dto.event_id)
        if (isExist) throw new ErrorHandler('Participant already exist', 409)
        const allowedColumns: (keyof EventParticipantInsertDTO)[] = ['participant_id', "event_id", 'status'];
        let key: keyof EventParticipantInsertDTO
        for (key in dto) {
            if (!allowedColumns.includes(key)) return false
        }
        return await this.repository.insertParticipant(dto)
    }

    async updateParticipant(participant_id: number, event_id: number, status: TEventParticipantStatus): Promise<CalendarEventItem | undefined> {
        const isExist = await this.isParticipantInEvent(participant_id, event_id)
        if (!isExist || !isNumberCorrect(participant_id) || !isNumberCorrect(event_id) || !this.allowedStatuses.includes(status)) throw new ErrorHandler('Not found', 404)
        const operationStatus = await this.repository.updateParticipant(participant_id, event_id, status)
        if (!operationStatus) throw new ErrorHandler('Operation failed', 400)
        return await this.eventService.findEventById(event_id)
    }

}