import type {Heartbeat, IHeartbeatTrafficRepository, IHeartbeatTrafficService} from "./types.js";
import {
    HEARTBEAT_INTERVAL,
    HEARTBEAT_MAX_ATTEMPTS_PER_USER,
    HEARTBEAT_MAX_LATENCY
} from "../configurations/heartbeat.config.js";


export class HeartbeatTrafficService implements  IHeartbeatTrafficService {
    private readonly heartbeatUsers = new Map<number,Heartbeat>();
    private intervalId:NodeJS.Timeout| null = null
    constructor (private readonly heartbeatTrafficRepository:IHeartbeatTrafficRepository) {

    }

    start():boolean {
        if (this.intervalId !== null) {
            console.warn('HeartbeatTrafficService tried to start but interval is already run!');
            return false
        }
        this.intervalId = setInterval(async()=>{
            if (this.heartbeatUsers.size === 0) return;
            for (const clientId of this.heartbeatUsers.keys()){
                await this.checkRegistry(clientId)
            }
        }, HEARTBEAT_INTERVAL)
        return true
    }

    async setHeartbeatStatus(clientId: number,state:boolean): Promise<boolean> {
        return await this.heartbeatTrafficRepository.markUserStatus(clientId, state)
    }

    async checkRegistry(clientId:number) {
        const value = this.heartbeatUsers.get(clientId)
        if (!value) return false
        const lastSeen:number = value.lastSeen;

        const now:number = Date.now();
        const diffBetween:number = now - lastSeen;

        const isDiffGreaterThanMaxAllowed:boolean = diffBetween > HEARTBEAT_MAX_LATENCY;

        if (isDiffGreaterThanMaxAllowed) {
            const currentAttempts = value.attempts;
            if (currentAttempts > HEARTBEAT_MAX_ATTEMPTS_PER_USER) {
                try {
                    const result = await this.setHeartbeatStatus(clientId,false)
                    if (result) {
                        this.deleteFromRegistry(clientId);
                    }
                    return true
                } catch (e) {
                    console.error(e)
                    return false
                }
            } else {
                this.updateRegistry(clientId,value,true)
            }
            return true
        }
        return true

    }

     updateRegistry(clientId:number,row:Heartbeat,shouldIncrementAttempts = false, shouldClearRegistry = false):boolean {
        const oldAttempts = row.attempts
        const newPayload:Heartbeat = {
            lastSeen: row.lastSeen,
            attempts: shouldIncrementAttempts ? row.attempts + 1 : (shouldClearRegistry ? 0 : row.attempts)
        }
        this.heartbeatUsers.set(clientId,newPayload)
        return newPayload.attempts > oldAttempts
    }
    deleteFromRegistry(clientId:number):boolean {
        return this.heartbeatUsers.delete(clientId)
    }
    async receiveHeartbeat(clientId:number):Promise<boolean> {
        const payload:Heartbeat = {
            lastSeen:Date.now(),
            attempts:0
        }
        if (!this.heartbeatUsers.has(clientId)) {
            try {
                const result = await this.setHeartbeatStatus(clientId,true)
                if (result) {
                    this.heartbeatUsers.set(clientId,payload);
                }
                return result;

            } catch (e) {
                console.error(e)
                return  false
            }
        }
        this.heartbeatUsers.set(clientId,payload);
        return  true

    }
}