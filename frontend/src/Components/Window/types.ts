import type React from "react";
import type {IconName} from "../Icon";

export interface WindowProps extends React.CSSProperties {
    children?:React.ReactNode;
    withShadow?:boolean
    description?:string
    icon?:IconName;
    onClick?:()=>void;
    barColor?:string
}