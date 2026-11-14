import type React from 'react';
import type {TFlexDirection, TFlexPosition, TPositionUnion} from '../../Types/Unions';

interface ContainerProps {
  width: string;
  height: string;
  position?: TPositionUnion;
  justifyContent?: TFlexPosition;
  direction?: TFlexDirection;
  alignItems?: TFlexPosition;
  gap?: string;
  padding?: string;
  backgroundColor?: string;
  borderRadius?: string;
  border?: string;
  margin?: string;
  minHeight?: string;
  maxHeight?: string;
  borderLeft?: string;
  borderRight?: string;
  overflowY?: React.CSSProperties['overflowY'];
  children?: any;
  ref?: React.RefObject<HTMLDivElement | null>;
  borderTop?: string;
  borderBottom?: string;
  boxShadow?: string;
  minWidth?: string;
  maxWidth?: string;
  shrink?: number;
  pointerEvents?: React.CSSProperties['pointerEvents'];
  overflowX?: React.CSSProperties['overflowX'];
  onBlur?: () => void;
  onClick?: () => void;
  grow?: number;
  scrollbarGutter?: React.CSSProperties['scrollbarGutter'];
  top?: string;
  right?: string;
  left?: string;
  zIndex?: string;
  whiteSpace?: React.CSSProperties['whiteSpace'];
  textOverflow?: React.CSSProperties['textOverflow'];
  bottom?: string;
  blur?: string;
  transform?: React.CSSProperties['transform'];

}

function FlexContainer({
  width,
  margin,
  height,
  position,
  children,
  backgroundColor,
  justifyContent,
  alignItems,
  gap,
  direction,
  padding,
  borderRadius,
  border,
  minHeight,
  maxHeight,
  borderLeft,
  borderRight,
  overflowY,
  right,
  left,
  ref,
  borderTop,
  borderBottom,
  boxShadow,
  minWidth,
  maxWidth,
  shrink,
  pointerEvents,
  overflowX,
  grow,
  scrollbarGutter,
  zIndex,
  whiteSpace,
  textOverflow,
  blur,
  bottom,
  transform,
  onBlur,
  onClick
}: ContainerProps) {
  return (
    <div
      style={{
        gap,
        width,
        margin,
        height,
        position,
        backgroundColor,
        display: 'flex',
        justifyContent,
        alignItems,

        flexDirection: direction,
        padding,
        borderRadius,
        border,
        minHeight,
        maxHeight,
        borderLeft,
        overflowY: overflowY,
        borderTop,
        borderBottom,
        boxShadow: boxShadow,
        minWidth,
        maxWidth,
        flexShrink: shrink,
        pointerEvents,
        overflowX,
        flexGrow: grow,
        scrollbarGutter: scrollbarGutter,
        zIndex,
        textOverflow,
        whiteSpace,
        bottom,
        borderRight,
        filter: blur ? `blur(${blur})` : '',
        transform,
        right,
        left
      }}
      ref={ref}
      onBlur={onBlur}
      onClick={onClick}
    >
      {children}
    </div >
  );
}
export default FlexContainer;
