import type {ObjectRequirements} from "../../services/types.js";

export const postReactionConfig:ObjectRequirements = {
    'post_id':{
        type:'number',
        requirements:{
            canBeNull:false
        }
    }
}