import type {EventInsertDTO, EventSearchOptions, EventUpdateDTO, IEventsRepository, IEventsService} from "./types.js";
import type {Event} from "./types.js";

export class EventsService implements IEventsService {
    constructor(private readonly eventsRepository: IEventsRepository) {}

    async findLatest(): Promise<Event[]> {
        return await this.eventsRepository.findLatest();
    }
    async delete(options: Omit<EventSearchOptions, "columnsInReturn">): Promise<boolean> {
        return await this.eventsRepository.delete(options);
    }

    async findAll(): Promise<Event[]> {
        return await this.eventsRepository.findAll()
    }

    async findOne(options: EventSearchOptions): Promise<Event | undefined> {
        return await this.eventsRepository.findOne(options);
    }

    async insert(document: EventInsertDTO): Promise<boolean> {
        return await this.eventsRepository.insert(document)
    }

    async update(document: EventUpdateDTO): Promise<boolean> {
        return await this.eventsRepository.update(document);
    }
}