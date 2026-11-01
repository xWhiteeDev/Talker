import type {TPostVisibility} from "../../../../types/components/IPost";
import type {TContentCreatorType} from "../../Creator/types";

export interface IUserContentProps {
    avatar: string;
    fullName: string;
    contentType: TContentCreatorType;
    visibleFor?: TPostVisibility;
    createdAt:string
}