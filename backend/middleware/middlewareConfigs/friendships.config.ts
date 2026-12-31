import type {ObjectRequirements} from "../../services/types.js";

export const friendshipsConfig:ObjectRequirements = {
    'profileId': {
        type:'number',
        requirements:{
            canBeNull:false
        }
    }
}