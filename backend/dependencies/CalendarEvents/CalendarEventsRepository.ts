import type {
    ICalendarEventRepository,
    CalendarEventInsertDTO,
    CalendarEventUpdateDTO, CalendarEventsResponsePacket, CalendarEventItem,
    CalendarEventItemPacket, CalendarEvents,
} from "./types.js";
import type {Pool, ResultSetHeader} from "mysql2/promise";
import type {TExecutor} from "../../database/helper/transactionRunner.js";

export class CalendarEventsRepository implements ICalendarEventRepository {
    constructor (private dbPool:Pool) {

    }
    async deleteAllClientEvents(clientID: number): Promise<boolean> {
        const query = 'DELETE FROM important_events WHERE created_by=:clientID';
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, {clientID})
        return result.affectedRows > 0
    }
    async deleteByID(userId:number,id: number): Promise<boolean> {
        const query  = 'DELETE FROM important_events WHERE created_by=:userId AND id=:id';
        const [result] = await this.dbPool.execute<ResultSetHeader>(query, {userId,id});
        return result.affectedRows > 0
    }

    async findById(id: number): Promise<CalendarEventItem | undefined> {
        const query = `SELECT pers.user_id as creator_id ,CONCAT_WS(' ', pers.first_name, pers.last_name) as creator_name, pers.avatar as creator_avatar, DAY(ie.start_date) as day_of_month, ie.name as event_name, ie.id as event_id FROM important_events as ie LEFT JOIN personal as pers ON pers.user_id=ie.created_by WHERE ie.id =:id LIMIT 1`;
        const [result] = await this.dbPool.query<CalendarEventItemPacket[]>(query,{id})
        return result[0] as CalendarEventItem | undefined
    }
    

    async findHostedByFriends(clientID: number): Promise<CalendarEvents | undefined> {
        const query: string = `WITH user_friends AS (
            SELECT (CASE WHEN f.user_id=:clientID THEN f.friend_id ELSE f.user_id END) as other_id,
            CONCAT_WS(' ', pers.first_name, pers.last_name) as full_name,
            pers.avatar
            FROM friendships as f 
            LEFT JOIN personal as pers ON pers.user_id = (SELECT CASE WHEN f.user_id=:clientID THEN f.friend_id ELSE f.user_id END)
            WHERE f.status='accepted' AND ((f.user_id=:clientID AND f.friend_id=(CASE WHEN f.user_id=:clientID THEN f.friend_id ELSE f.user_id END)) OR (f.user_id=(CASE WHEN f.user_id=:clientID THEN f.friend_id ELSE f.user_id END) AND f.friend_id=:clientID))
        ),
            friends_events AS ( 
                SELECT uf.other_id as creator_id ,uf.avatar as creator_avatar, uf.full_name as creator_name, DAY(ie.start_date) as day_of_month, ie.name as event_name, ie.id as event_id FROM user_friends as uf
                    INNER JOIN important_events as ie ON ie.created_by=other_id AND ie.start_date >= DATE_SUB(CURDATE(), INTERVAL DAY(CURDATE())-1 DAY ) AND ie.start_date <= LAST_DAY(CURDATE())
                    AND MONTH(ie.start_date) = MONTH(CURDATE()) AND YEAR(ie.start_date) = YEAR(CURDATE()) AND EXISTS (SELECT 1 FROM event_participants as ep WHERE ep.event_id=ie.id AND ep.participant_id=:clientID AND ep.status='accepted')
            ),
            user_events AS (
             SELECT pers.user_id as creator_id ,CONCAT_WS(' ', pers.first_name, pers.last_name) as creator_name, pers.avatar as creator_avatar, DAY(ie.start_date) as day_of_month, ie.name as event_name, ie.id as event_id 
             FROM important_events as ie LEFT JOIN personal as pers ON pers.user_id=:clientID
             WHERE created_by =:clientID AND MONTH(ie.start_date) = MONTH(CURDATE()) AND YEAR(ie.start_date) = YEAR(CURDATE()) 
            )
            SELECT JSON_OBJECT('friends_events',(SELECT JSON_ARRAYAGG(JSON_OBJECT('creator_id',fe.creator_id, 'creator_name', fe.creator_name, 'creator_avatar', fe.creator_avatar, 'day_of_month', fe.day_of_month, 'event_name',fe.event_name,'event_id', fe.event_id )) FROM friends_events as fe),
                               'user_events',(SELECT JSON_ARRAYAGG(JSON_OBJECT('creator_id',ue.creator_id, 'creator_name', ue.creator_name, 'creator_avatar', ue.creator_avatar, 'day_of_month', ue.day_of_month, 'event_name',ue.event_name, 'event_id', ue.event_id)) FROM user_events as ue)
            )  as result
            `
        const [[events]] = await this.dbPool.query<CalendarEventsResponsePacket[]>(query,{clientID})
        return events ? events['result'] : undefined
    }

    async insert(dto: CalendarEventInsertDTO,executor:TExecutor): Promise<number | null> {
        const queryImportantEvent = "INSERT INTO important_events (name, start_date, created_by) VALUES (:name, :date, :created_by)";
        const [importantEventResult] = await executor.execute<ResultSetHeader>(queryImportantEvent, { ...dto});
        const queryEventParticipant = "INSERT INTO event_participants (event_id, participant_id,status) SELECT :insert_id, :created_by, 'accepted' UNION ALL SELECT DISTINCT :insert_id, CASE WHEN f.user_id=:created_by THEN f.friend_id ELSE f.user_id END, 'awaiting' FROM friendships as f WHERE f.status='accepted' AND (f.user_id=:created_by OR f.friend_id=:created_by)";
        await executor.execute(queryEventParticipant, {insert_id:importantEventResult.insertId, created_by:dto.created_by})
        return importantEventResult.insertId
    }

    async update(userId:number,id:number,dto: CalendarEventUpdateDTO): Promise<boolean> {
        const queryKeys:string[] = []
        const queryParams:Partial<Record<keyof CalendarEventUpdateDTO, any> & {id:number, userId:number}> = {id,userId}
        let key:keyof CalendarEventUpdateDTO;
        for (key in dto) {
            queryKeys.push(`${key}=:${key}`);
            queryParams[key] = dto[key]
        }
        const fullQuery:string = `UPDATE important_events SET ${queryKeys.join(', ')} WHERE created_by=:userId AND id=:id`
        const [result] = await this.dbPool.execute<ResultSetHeader>(fullQuery, {...queryParams});
        return result.affectedRows > 0


    }

}