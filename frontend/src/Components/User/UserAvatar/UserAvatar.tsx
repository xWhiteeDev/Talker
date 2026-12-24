import type React from 'react';
import style from './UserAvatar.module.css';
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
  return <img className={style.container} style={{...props, objectFit: 'cover', cursor: props.onClick ? 'pointer' : 'inherit', aspectRatio:props.aspectRatio}} onClick={props.onClick} src={props.avatarUrl} alt={'User avatar'} />;
}
