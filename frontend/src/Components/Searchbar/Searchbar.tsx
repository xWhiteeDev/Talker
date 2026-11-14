import type { Icons } from '../Icon';
import Input from '../Input/Input';

interface SearchbarProps {
  width: string;
  height: string;
  placeholder: string;
  value: string | undefined;
  onInput(v: string): void;
  onConfirm(value: string): void;
  icon?: keyof typeof Icons;
}

export default function Searchbar(props: SearchbarProps) {
  return (
    <Input
      type="text"
      onInput={props.onInput}
      value={props.value}
      fontSize="1.1rem"
      fontWeight="600"
      inputMode="search"
      iconWidth="20"
      iconAlign='center'
      iconHeight='20'
      width={props.width}
      height={props.height}
      icon={props.icon}
      placeholder={props.placeholder}
      onConfirm={props.onConfirm}
      backgroundColor="white"
      borderRadius="10px"
    />
  );
}
