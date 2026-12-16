import type React from 'react';
import type {TFlexDirection, TFlexPosition, TPositionUnion} from '../../Types/Unions';

interface ContainerProps {
  width?: string;
  height?: string;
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
  children?: React.ReactNode;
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
  backgroundImage?: React.CSSProperties['backgroundImage'];
  backgroundPosition?: React.CSSProperties['backgroundPosition'];
  backgroundSize?: React.CSSProperties['backgroundPosition'];
  backgroundClip?: React.CSSProperties['backgroundClip'];
  backgroundRepeat?: React.CSSProperties['backgroundRepeat'];
  aspectRatio?: string;
  cursor?: React.CSSProperties['cursor'];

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
    backgroundRepeat,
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
  backgroundImage,
  backgroundClip,
  backgroundPosition,
  backgroundSize,
  aspectRatio,
  cursor,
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
          backgroundRepeat,
        alignItems,
        aspectRatio,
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
        left,
        backgroundPosition,
        backgroundSize,
        backgroundClip,
        backgroundImage: `url(${backgroundImage})`,
        cursor
      }}
      ref={ref}
      onBlur={onBlur}
      onClick={onClick}
      onMouseOver={(e) => {if (onClick) e.currentTarget.style.cursor = 'pointer';}}
    >
      {children}
    </div >
  );
}
export default FlexContainer;
