import type React from "react";
import type {Icons} from "../Icon";

export interface EditableAreaProps extends Omit<React.CSSProperties, 'display'> {
    placeholder?: string;
    icon?: keyof typeof Icons;
    onInput?(v: string | undefined): void;
    onFocus?(state: boolean): void;
    value:string | undefined;
    cleanValue?:boolean
}