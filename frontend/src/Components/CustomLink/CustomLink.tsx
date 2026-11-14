import style from './CustomLink.module.css';
interface CustomLinkProps {
  text: string;
}
function CustomLink(props: CustomLinkProps) {
  return <div className={style.LinkContainer}>{props.text}</div>;
}
export default CustomLink;
