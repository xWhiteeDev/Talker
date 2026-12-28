import type {ObjectRequirements} from "../../services/types.js";

export const commentConfig:ObjectRequirements = {
    post_id: {
        type:'number',
        requirements:{
            canBeNull:false,
        }
    },
    parent_id: {
        type:'number',
        requirements:{
            canBeNull:true
        }
    },
    content: {
        type:'string',
        requirements:{
            canBeNull:false,
            minLength:1,
            maxLength:100
        }
    }

}

export const commentFindByPostIdConfig:ObjectRequirements = {
    postId: {
        type:'number',
        requirements:{
            canBeNull:false
        }
    }
}