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
  maxHeight?: string;
  whiteSpace?: React.CSSProperties['whiteSpace'];
  overflow?: React.CSSProperties['overflow'];
  overflowWrap?:React.CSSProperties['overflowWrap']
  textOverflow?: React.CSSProperties['textOverflow'];
  height?: React.CSSProperties['height'];
  border?:React.CSSProperties['border'];
  onClick?: () => void;
}

function CustomText(props: CustomTextProps) {
  return (
    <span
      style={{
          border:props.border,
        whiteSpace: props.whiteSpace,
        overflow: props.overflow,
        textOverflow: props.textOverflow,
        color: props.color,
        textAlign: props.textAlign ?? 'start',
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
        height: props.height,
        borderRadius: props.borderRadius,
        maxHeight: props.maxHeight,
        userSelect: 'none',
        touchAction: 'none', overflowWrap:props.overflowWrap
      }}
      className={props.className}
      onMouseOver={(el) => {if (props.onClick) el.currentTarget.style.cursor = 'pointer';}}
      onClick={props.onClick}
    >
      {props.text}
    </span >
  );
}
export default CustomText;
