import type {ObjectRequirements} from "../../services/types.js";

export const searchConfig:ObjectRequirements = {
    search:{
        type:'string',
        requirements:{
            canBeNull:false,
            regex: /^\P{Extended_Pictographic}+$/u,
            minLength:2,
            maxLength:30
        }
    }
}