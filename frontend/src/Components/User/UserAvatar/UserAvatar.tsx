import type React from 'react';
type TAvatarShape = 'rounded' | 'circle' | 'box';
interface UserAvatarProps {
  avatarUrl: string | undefined;
  type?: TAvatarShape;
  margin?: string;
  width?: string;
  height?: string;
  aspectRatio?: string;
  border?: string;
  isRounded?: boolean;
  borderRadius?: string;
  position?: React.CSSProperties['position'];
  bottom?: string;
  transform?: React.CSSProperties['transform'];
  onClick?: () => void;
}

export default function UserAvatar(props: UserAvatarProps) {
  return (
      <div
          style={{
            borderRadius: props.borderRadius,
            overflow: 'hidden',
            height: props.height ?? 'auto',
            width: props.width ?? 'auto',
            aspectRatio: props.aspectRatio,
            display: 'inline-block',
            isolation: 'isolate',
          }}
      >
        <img
            style={{
              display: 'block',
              height: '100%',
              width: '100%',
              objectFit: 'cover',
              borderRadius: 'inherit',
              cursor: props.onClick ? 'pointer' : 'inherit',
            }}
            onClick={props.onClick}
            src={props.avatarUrl}
            alt="User avatar"
        />
      </div>
  );
}
