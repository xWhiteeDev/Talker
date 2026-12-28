import type {ObjectRequirements} from "../../services/types.js";

export const eventParticipantsConfig:ObjectRequirements = {
    'event_id': {
        type:'number',
        requirements:{
            canBeNull:false,
            min:0
        }
    },
    'participant_id': {
        type:'number',
        requirements:{
            canBeNull:false,
            min:0
        }
    },
    'status': {
        type:'string',
        requirements:{
            expectedValues:['awaiting','rejected', 'accepted'],
            canBeNull:false
        }
    }
}
