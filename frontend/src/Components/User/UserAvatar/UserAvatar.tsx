import style from './UserAvatar.module.css';
type TAvatarShape = 'rounded' | 'circle' | 'box';
interface UserAvatarProps {
  avatarUrl: string | undefined;
  type?: TAvatarShape;
  margin?: string;
  width?: string;
  height?: string;
  aspectRatio?: string;
  border?:string;
  isRounded?:boolean
}

export default function UserAvatar(props: UserAvatarProps) {
  return <img className={style.container} style={{ ...props,objectFit:'cover' ,borderRadius:props.isRounded ? '50%': '0%' }} src={props.avatarUrl} alt={'User avatar'} />;
}
