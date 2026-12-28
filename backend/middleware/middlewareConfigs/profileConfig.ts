import type {ObjectRequirements} from "../../services/types.js";

export const profileFetchingDataConfig:ObjectRequirements = {
    'profileId': {
        type:'number',
        requirements:{
            canBeNull:false
        }
    }
}
export const favoriteProfileInsertConfig:ObjectRequirements = {
    'favorite_user_id': {
        type:'number',
        requirements:{
            canBeNull:false
        }
    }
}
export const favoriteProfileDeleteConfig:ObjectRequirements = {
    'favorite_user_id': {
        type:'number',
        requirements:{
            canBeNull:false,

        }
    }
}