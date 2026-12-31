import type {ReactNode} from "react";
import type {TButtonType, TTextAlign, TFlexPosition} from "../../Types/Unions";
import type {IconName} from "../Icon";
import type React from "react";

export interface ButtonProps {
  width?: string;
  height?: string;
  backgroundColor: string;
  submitFor?: string;
  text?: string | ReactNode;
  type?: TButtonType;
  color?: string;
  fontSize?: string;
  border?: string;
  fontWeight?: string;
  padding?: string;
  textAlign?: TTextAlign;
  form?: string;
  icon?: IconName;
  iconWidth?: string;
  iconHeight?: string;
  iconAspectRatio?: string;
  itemsAlignPosition?: TFlexPosition;
  itemsJustifyPosition?: TFlexPosition;
  gap?: string;
  disabled?: boolean;
  withoutShadow?: boolean;
  borderRadius?: string;
  aspectRatio?: string;
  iconColor?: string;
  position?: React.CSSProperties['position'];
  top?: string;
  bottom?: string;
  right?: string;
  left?: string;
  onClick?: () => unknown;
}