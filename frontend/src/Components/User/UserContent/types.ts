import type {TPostVisibility} from "../../../Types/components/PostData";
import type {TContentCreatorType} from "../../Creator/types";

export interface UserContentProps {
    avatar: string;
    fullName: string;
    contentType: TContentCreatorType;
    visibleFor?: TPostVisibility;
    isExtended?:boolean
    createdAt:string
}