import type {ObjectRequirements} from "../../services/types.js";

export const commentReactionPostConfig: ObjectRequirements = {
    'post_id': {
        type:'number',
        requirements:{
            canBeNull:false,
        }
    }
}
export const commentReactionDeleteConfig: ObjectRequirements = {
    'post_id': {
        type:'number',
        requirements:{
            canBeNull:false,
        }
    },
    'comment_id': {
        type:'number',
        requirements:{
            canBeNull:true,
        }
    },
}