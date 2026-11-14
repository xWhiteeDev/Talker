import style from './Checkbox.module.css';

interface CheckboxProps {
  text?: string;
  fontSize?:string
}

function Checkbox(props: CheckboxProps) {
  return (
    <div className={style.CheckboxContainer}>
      <input type="checkbox" />
      <span style={{fontSize:props.fontSize}}>{props.text}</span>
    </div>
  );
}
export default Checkbox;
