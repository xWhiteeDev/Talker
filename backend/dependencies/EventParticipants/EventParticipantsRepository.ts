import type {
    EventParticipant,
    EventParticipantInsertDTO, EventParticipantRow,
    IEventParticipantRepository
} from "./types.js";
import type {Pool, ResultSetHeader} from "mysql2/promise";
import type {RowDataPacket} from "mysql2";

class TEventParticipantStatus {
}

export class EventParticipantsRepository implements IEventParticipantRepository {
    constructor(private pool:Pool) {
    }
    async findParticipantRows(participant_id: number, status: TEventParticipantStatus): Promise<EventParticipant[]> {
        const query = `SELECT CONCAT_WS(' ', pers.first_name, pers.last_name) as inviter_name, pers.avatar as inviter_avatar, ie.name as event_name, ie.created_by as inviter_id, ie.start_date, ie.id as event_id FROM event_participants as ep LEFT JOIN important_events as ie ON ie.id=ep.event_id LEFT JOIN personal as pers ON pers.user_id=ie.created_by WHERE ep.participant_id=:participant_id AND ep.status=:status AND EXISTS(SELECT 1 FROM friendships as f WHERE f.status='accepted' AND ((f.user_id=ie.created_by AND f.friend_id=:participant_id ) OR (f.user_id=:participant_id AND f.friend_id=ie.created_by)) )`;
        // @ts-ignore
        const [result] = await  this.pool.query<RowDataPacket[]>(query, {participant_id, status});
        return result as EventParticipant[]
    }
    async deleteParticipant(participant_id: number,event_id:number): Promise<boolean> {
        const query:string = `DELETE FROM event_participants WHERE participant_id=:participant_id AND event_id=:event_id`;
        const [result] = await this.pool.execute<ResultSetHeader>(query, {participant_id, event_id})
        return result.affectedRows > 0
    }
    async isParticipantInEvent(participant_id:number,event_id:number): Promise<boolean> {
        const query = 'SELECT 1 FROM event_participants WHERE participant_id=:participant_id AND event_id=:event_id LIMIT 1';
        const [[result]] = await this.pool.query<EventParticipantRow[]>(query,{participant_id,event_id});
        return !!result
    }
    async findById(id: number): Promise<EventParticipant[]> {
        const query:string = `SELECT * FROM event_participants WHERE id=:id`;
        const [result] = await this.pool.query<EventParticipantRow[]>(query, {id})
        return result
    }

    async findByStatusInEvent(event_id: number, status: TEventParticipantStatus): Promise<EventParticipant[]> {
        const query:string = `SELECT ep.participant_id as participant_id, CONCAT_WS(' ', pers.first_name, pers.last_name) as participant_name, pers.avatar, ep.event_id FROM event_participants as ep LEFT JOIN personal as pers ON pers.user_id=ep.participant_id WHERE event_id=:event_id AND status=:status `;
        // @ts-ignore
        const [result] = await this.pool.query<EventParticipantRow[]>(query, {event_id,status})
        return result
    }

    async findParticipant(participant_id: number, event_id:number): Promise<EventParticipant[]> {
        const query = `SELECT p.participant_id as participant_id, CONCAT_WS(' ', pers.first_name, pers.last_name) as participant_name, pers.avatar, ep.event_id FROM event_participants as ep  LEFT JOIN personal as pers ON pers.user_id=:participant_id WHERE participant_id=:participant_id AND event_id=:event_id`;
        const [result] = await this.pool.query<EventParticipantRow[]>(query,{participant_id,event_id})
        return result
    }

    async insertParticipant(dto: EventParticipantInsertDTO): Promise<boolean> {
       const query = `INSERT INTO (event_id, participant_id, status) VALUES (:event_id, :participant_id, :status)`;
       const [result] = await this.pool.execute<ResultSetHeader>(query, {...dto});
       return result.affectedRows >0
    }

    async updateParticipant(participant_id:number,event_id:number,status:TEventParticipantStatus): Promise<boolean> {
        const fullQuery:string = `UPDATE event_participants SET status=:status WHERE participant_id=:participant_id AND event_id=:event_id`;
        // @ts-ignore
        const [result] = await this.pool.execute<ResultSetHeader>(fullQuery,{participant_id, event_id,status});
        return result.affectedRows > 0
    }

}