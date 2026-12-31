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
    'date': {
        type:'date',
        requirements:{
            canBeNull:false
        }
    }
}

export const calendarEventDeleteConfig:ObjectRequirements = {
    'id': {
        type:'number',
        requirements:{
            canBeNull:false
        }
    }
}