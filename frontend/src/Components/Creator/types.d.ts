import type {TPostVisibility} from "../../Types/components/PostData";
import type {IconName} from "../Icon";


export interface CreatorOptionBarIconAction {
    name: string;
    iconName: IconName;
    width: string;
    height: string;
    color?: string;
    dataIcons?: CreatorContentIconData[];
    index?: number;
    action?: () => void;
    hover?: () => void;
}

interface CreatorOptionBarProps {
    icons: CreatorOptionBarIconAction[];
    width: string;
    height: string;
    maxHeight?: string;
    minHeight?: string;
    backgroundColor?: string;
    borderRadius?: string;
    boxShadow?: string;
    justifyContent?: TFlexPosition;
    alignItems?: TFlexPosition;
    gap?: string;
}

export interface ContentCreatorProps {
    width: string;
    height: string;
    minHeight?: string;
    maxHeight?: string;
    contentType: TContentCreatorType;
    backgroundColor?: string;
    withBookmark?: boolean;
    gap?: string;
    borderRadius?: string;
    bookmarkText?: string;
    bookmarkColor?: string;
    fullName?: string;
    avatar?: string;
    boxShadow?: string;
    placeholder?: string;
    placeholderIco?: IconName;
    topic?: string;
    buttonText?: string;
    onClick?: () => void;
    setTopic?: (topicText: string ) => void;
    setContentText?: (contentText: string) => void;
    topicText?: string | undefined;
    contentText?: string | undefined;
    clearValue?:boolean
    icons: CreatorOptionBarIconAction[];
}

export interface CreatorContentIconData {
    iconName: IconName;
    data: string;
}

export type TContentCreatorType = "post" | "comment";