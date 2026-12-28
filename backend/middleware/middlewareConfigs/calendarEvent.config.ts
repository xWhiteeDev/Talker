import type {ObjectRequirements} from "../../services/types.js";



export const calendarEventConfig:ObjectRequirements = {
    'name': {
        type:'string',
        requirements:{
            canBeNull:false,
            minLength:1,
            maxLength:20
        }
    },

}