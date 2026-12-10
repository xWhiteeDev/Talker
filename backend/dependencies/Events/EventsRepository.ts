import type {EventInsertDTO, EventRow, EventSearchOptions, EventUpdateDTO, Event,IEventsRepository} from "./types.js";
import type {Pool, ResultSetHeader} from "mysql2/promise";

export class EventsRepository implements IEventsRepository {
    constructor (private dbPool:Pool) {
    }
    async findAll(): Promise<Event[]> {
        const query:string = 'SELECT * FROM events'
        const [result]= await this.dbPool.query<EventRow[]>(query)
        return result as Event[]
    }
    async findLatest():Promise<Event[]> {
        const query:string = 'SELECT * FROM events ORDER BY execute_date DESC LIMIT 7'
        const [result]= await this.dbPool.query<EventRow[]>(query);
        return result as Event[];
    }
    async findOne(options: EventSearchOptions): Promise<Event | undefined> {
        const query:string = `SELECT ${options.columnsInReturn ? options.columnsInReturn.join(',') : '*'} FROM events WHERE ${options.columnName}=:${options.filter}` ;
        const [[foundResult]] = await this.dbPool.query<EventRow[]>(query);
        return foundResult
    }

    async insert(document: EventInsertDTO): Promise<boolean> {
        const query:string = 'INSERT INTO events (name,execute_date) VALUES (:name, :execute_date)';
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, {...document});
        return result.affectedRows > 0
    }

    async update(document: EventUpdateDTO): Promise<boolean> {
        const allowedColumns:(keyof Event)[] = ['name','execute_date'];
        const keys:string[] = []
        const keysValues:Record<string,any> = {id:document.id}
        for (const key of allowedColumns) {
            if (!allowedColumns.includes(key)) {
                continue;
            }
            keys.push(`${key}=:${key}`)
            keysValues[key] = key;
        }
        const query:string = `UPDATE events SET ${keys.join(',')} WHERE id=:id`;
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, {...keysValues});
        return result.affectedRows > 0
    }
    async delete(options: Omit<EventSearchOptions,'columnsInReturn'>): Promise<boolean> {
        const allowedColumns:(keyof Event)[] = ['name','execute_date', 'id'];
        const isColumnIncluded:boolean = allowedColumns.includes(options.columnName);
        if (!isColumnIncluded) return false;
        const query:string = `DELETE FROM events WHERE ${options.columnName}=:${options.filter}`;
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, {[options.columnName]: options.filter});
        return result.affectedRows > 0
    }

}



