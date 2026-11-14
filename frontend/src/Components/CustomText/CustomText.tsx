import type React from 'react';
import type {TTextAlign} from '../../Types/Unions';

interface CustomTextProps {
  text: React.ReactNode | string;
  color?: string;
  fontSize?: React.CSSProperties['fontSize'];
  fontWeight?: string;
  textShadow?: string;
  textAlign?: TTextAlign;
  className?: string;
  bottomBorder?: string;
  padding?: string;
  position?: React.CSSProperties['position'];
  top?: string;
  left?: string;
  pointerEvents?: React.CSSProperties['pointerEvents'];
  backgroundColor?: string;
  width?: string;
  borderRadius?: string;
  maxHeight?:string
}

function CustomText(props: CustomTextProps) {
  return (
    <span
      style={{
        color: props.color,
        textAlign: props.textAlign,
        fontSize: props.fontSize ?? '1rem',
        fontWeight: props.fontWeight ?? '500',
        textShadow: props.textShadow,
        borderBottom: props.bottomBorder,
        padding: props.padding,
        position: props.position,
        top: props.top,
        left: props.left,
        pointerEvents: props.pointerEvents,
        backgroundColor: props.backgroundColor,
        width: props.width,
        borderRadius: props.borderRadius,
        overflowY:'auto',
        overflowWrap: 'anywhere',
        maxHeight:props.maxHeight
      }}
      className={props.className}
    >
      {props.text}
    </span >
  );
}
export default CustomText;
