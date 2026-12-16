import type {
    IImportantEventsRepository,
    ImportantEvents,
    ImportantEventsInsertDTO, ImportantEventsRow,
    ImportantEventsUpdateDTO
} from "./types.js";
import type {Pool, ResultSetHeader} from "mysql2/promise";

export class ImportantEventsRepository implements IImportantEventsRepository {
    constructor (private dbPool:Pool) {

    }
    async deleteAllClientEvents(clientID: number): Promise<boolean> {
        const query = 'DELETE FROM important_events WHERE created_by=:clientID';
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, {clientID})
        return result.affectedRows > 0
    }

    async deleteByID(id: number): Promise<boolean> {
        const query  = 'DELETE FROM important_events WHERE id=:id';
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, {id});
        return  result.affectedRows >0
    }

   async findAll(): Promise<ImportantEvents[]> {
        const query = 'SELECT * FROM important_events';
        const [result] = await this.dbPool.query<ImportantEventsRow[]>(query)
        return result as ImportantEvents[]
    }

    async findByCreator(creatorID: number): Promise<ImportantEvents[]> {
        const query = 'SELECT * FROM important_events WHERE created_by=:creatorID';
        const [result] = await this.dbPool.query<ImportantEventsRow[]>(query, {creatorID})
        return result as ImportantEvents[]
    }

    async findById(id: number): Promise<ImportantEvents | undefined> {
        const query = 'SELECT * FROM important_events WHERE id=:id';
        const [[result]] = await this.dbPool.query<ImportantEventsRow[]>(query,{id})
        return result as ImportantEvents
    }

    async findByName(name: string): Promise<ImportantEvents[]> {
        const query = 'SELECT * FROM important_events WHERE name=:name';
        const [result] = await this.dbPool.query<ImportantEventsRow[]>(query,{name});
        return result as ImportantEvents[]
    }

    async findHostedByFriends(clientID: number): Promise<ImportantEvents[]> {
        const query = "WITH user_friends AS (SELECT (SELECT CASE user_id=:clientID THEN friend_id ELSE user_id END) as other_id, CONCAT_WS(' ', pers.first_name, pers.last_name) as full_name, pers.avatar FROM friendships LEFT JOIN personal as pers ON pers.user_id=other_id WHERE (status='accepted' AND (user_id=:clientID OR friend_id=:clientID)), friends_events AS ( SELECT ie.name, ie.date, * FROM user_friends LEFT JOIN important_events as ie ON ie.created_by=other_id), SELECT * FROM friends_events"
        const [result] = await this.dbPool.query<ImportantEventsRow[]>(query,{clientID});
        return result as ImportantEvents[]
    }

    async insert(dto: ImportantEventsInsertDTO): Promise<boolean> {
        const query = "INSERT INTO important_events (name, date, created_by) VALUES (:name, :date, :created_by)";
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, { ...dto});
        return result.affectedRows > 0
    }

    async update(dto: ImportantEventsUpdateDTO): Promise<boolean> {
        const query:string[] = []
        const queryParams:Partial<Record<keyof ImportantEventsUpdateDTO, any>> = {}
        let key:keyof ImportantEventsUpdateDTO;
        for (key in dto) {
            query.push(`${key}=:${key}`);
            queryParams[key] = dto[key]
        }
        const fullQuery:string = query.join(',');
        const [result] = await this.dbPool.execute<ResultSetHeader>(fullQuery, {...queryParams});
        return  result.affectedRows > 0


    }

}