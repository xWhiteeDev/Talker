import type {TPostVisibility} from "../../../Types/components/PostData";
import type {TContentCreatorType} from "../../Creator/types";

interface RelatedUser {
    fullName: string;
    onClick: () => void;
}

export interface UserContentProps {
    avatar: string;
    fullName: string;
    contentType: TContentCreatorType;
    visibleFor?: TPostVisibility;
    relatedUser?: RelatedUser;
    isExtended?: boolean;
    createdAt: string;
    onClick: () => void;
}