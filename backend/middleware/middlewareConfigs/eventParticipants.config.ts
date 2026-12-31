import type {ObjectRequirements} from "../../services/types.js";

export const eventParticipantsConfig:ObjectRequirements = {
    'event_id': {
        type:'number',
        requirements:{
            canBeNull:false,
            min:0
        }
    }
}
