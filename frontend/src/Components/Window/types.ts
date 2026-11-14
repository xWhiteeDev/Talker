import type React from "react";

export interface WindowProps extends React.CSSProperties {
    children?:React.ReactNode;
    withShadow?:boolean
    description?:string
}