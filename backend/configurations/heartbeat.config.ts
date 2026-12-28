export const HEARTBEAT_INTERVAL = 60_000 as const  //Time is provided in ms.
export const HEARTBEAT_MAX_LATENCY = 120_000 + 300  //max 2s for be sure for heartbeat didn't come + net travel latency
export const HEARTBEAT_MAX_ATTEMPTS_PER_USER = 2 as const