import type {IHeartbeatTrafficRepository} from "./types.js";
import type {Pool, ResultSetHeader} from "mysql2/promise";


export class HeartbeatTrafficRepository implements  IHeartbeatTrafficRepository {
    constructor (private readonly pool:Pool) {
    }

    async markUserStatus(clientId: number, status: boolean): Promise<boolean> {
        const query:string = `UPDATE accounts SET is_online=:status WHERE id=:clientId LIMIT 1`;
        const [result] = await this.pool.execute<ResultSetHeader>(query,{clientId,status})
        return result.affectedRows > 0
    }

}