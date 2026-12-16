import type {
    IImportantEventsRepository,
    IImportantEventsService,
    ImportantEvents,
    ImportantEventsInsertDTO,
    ImportantEventsUpdateDTO
} from "./types.js";


export class ImportantEventsService implements IImportantEventsService {
    private allowedColumns:(keyof ImportantEventsInsertDTO)[] = ['name', 'created_by', 'date'];
    constructor (private repository:IImportantEventsRepository) {
    }
    async deleteAllClientEvents(clientID: number): Promise<boolean> {
        return isNaN(clientID) || clientID < 0 ? false : await this.repository.deleteAllClientEvents(clientID);
    }

    async deleteByID(id: number): Promise<boolean> {
        return isNaN(id) || id < 0 ? false : await this.repository.deleteByID(id);
    }

    async findAllEvents(): Promise<ImportantEvents[]> {
        return await this.repository.findAll()
    }

    async findEventById(id: number): Promise<ImportantEvents | undefined> {
        return isNaN(id) || id < 0 ? undefined : await this.repository.findById(id);
    }

    async findEventsByCreator(creatorID: number): Promise<ImportantEvents[]> {
        return isNaN(creatorID) || creatorID < 0 ? [] : await this.repository.findByCreator(creatorID);

    }

    async findEventsByName(name: string): Promise<ImportantEvents[]> {
        return typeof name !== 'string' || name.length === 0 ? [] : await this.repository.findByName(name);
    }

    async findEventsHostedByFriends(clientID: number): Promise<ImportantEvents[]> {
        return isNaN(clientID) || clientID < 0 ? [] : await  this.repository.findHostedByFriends(clientID)
    }

    async insertEvent(dto: ImportantEventsInsertDTO): Promise<boolean> {
        let key: keyof ImportantEventsInsertDTO;
        for (key in dto ) {
            if (!this.allowedColumns.includes(key)) {
                return false
            }
        }
        return await this.repository.insert(dto)
    }

    async updateEvent(dto: ImportantEventsUpdateDTO): Promise<boolean> {
        let key: keyof ImportantEventsInsertDTO;
        for (key in dto) {
            if (!this.allowedColumns.includes(key)){
                return false;
            }
        }
        return await this.repository.update(dto);
    }

}