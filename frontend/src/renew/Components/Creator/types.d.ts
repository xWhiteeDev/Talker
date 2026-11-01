import type {TPostVisibility} from "../../../types/components/IPost";
import type {IconName} from "../Icon";


export interface ICreatorOptionBarIconAction {
    name: string;
    iconName: IconName;
    width: string;
    height: string;
    color?: string;
    dataIcons?: ICreatorContentIconData[];
    index?: number;
    action?: () => void;
    hover?: () => void;
}

interface ICreatorOptionBarProps {
    icons: ICreatorOptionBarIconAction[];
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

export interface IContentCreatorProps {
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
    placeholderIco?:IconName
    topic?: string;
    buttonText?: string;
    onClick?: (content: string, topic?: string) => void;
    icons: ICreatorOptionBarIconAction[];
}

export interface ICreatorContentIconData {
    iconName: IconName;
    data: string;
}

export type TContentCreatorType = "post" | "comment";