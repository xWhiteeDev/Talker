import type {
    CalendarEventInsertDTO,
    CalendarEventItem, CalendarEvents,
    CalendarEventUpdateDTO,
    ICalendarEventRepository,
    ICalendarEventService
} from "./types.js";
import type {TransactionRunner} from "../../database/helper/transactionRunner.js";

export class CalendarEventsService implements ICalendarEventService {
    private allowedColumns:(keyof CalendarEventInsertDTO)[] = ['name', 'created_by', 'date'];
    constructor (private repository:ICalendarEventRepository,private runner:TransactionRunner) {
    }
    async deleteAllClientEvents(clientID: number): Promise<boolean> {
        return isNaN(clientID) || clientID < 0 ? false : await this.repository.deleteAllClientEvents(clientID);
    }

    async deleteByID(id: number): Promise<boolean> {
        return isNaN(id) || id < 0 ? false : await this.repository.deleteByID(id);
    }

    async findAllEvents(): Promise<CalendarEventItem[]> {
        return await this.repository.findAll()
    }

    async findEventById(id: number): Promise<CalendarEventItem | undefined> {
        return isNaN(id) || id < 0 ? undefined : await this.repository.findById(id);
    }

    async findEventsByCreator(creatorID: number): Promise<CalendarEventItem[]> {
        return isNaN(creatorID) || creatorID < 0 ? [] : await this.repository.findByCreator(creatorID);

    }

    async findEventsByName(name: string): Promise<CalendarEventItem[]> {
        return typeof name !== 'string' || name.length === 0 ? [] : await this.repository.findByName(name);
    }

    async findEventsHostedByFriends(clientID: number): Promise<CalendarEvents | undefined> {
        return isNaN(clientID) || clientID < 0 ? undefined : await this.repository.findHostedByFriends(clientID)
    }

    async insertEvent(dto: CalendarEventInsertDTO): Promise<CalendarEventItem | undefined> {
        let key: keyof CalendarEventInsertDTO;
        for (key in dto ) {
            if (!this.allowedColumns.includes(key)) {
                return
            }
        }
        const resultID = await this.runner.run(async (connection)=> await this.repository.insert(dto, connection))
        return resultID ? await this.repository.findById(resultID) : undefined
    }

    async updateEvent(id:number,dto: CalendarEventUpdateDTO): Promise<boolean> {
        let key: keyof CalendarEventInsertDTO;
        for (key in dto) {
            if (!this.allowedColumns.includes(key)){
                return false;
            }
        }
        return await this.repository.update(id,dto);
    }

}