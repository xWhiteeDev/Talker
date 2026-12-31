import type {JwtPayload} from "jsonwebtoken";

export interface DecodedPayload extends JwtPayload {
    id:number;
    tokenType:string;
}
export interface Requirement {
    [key: string]: RequirementOptions
}

export interface RequirementOptions {
    minLength: number;
    maxLength: number;
    type: AllowedRequirementType;
    isRequired:boolean;
    trimmed?:boolean
}


type AllowedRequirementType = 'string' | 'number' | 'array' | 'object'

