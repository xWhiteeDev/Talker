import CustomText from '../CustomText/CustomText';
import FlexContainer from '../FlexContainer/FlexContainer';
import {Icon} from '../Icon/Icon';
import type {WindowProps} from './types';
import style from './Window.module.css';

export default function Window(props: WindowProps) {
  return (
    <div className={style.container}  style={{...props, boxShadow: props.withShadow ? '2px 3px 7px #00000033' : ''}}>
      <FlexContainer width={'100%'} alignItems='center' gap={"0.2rem"} onClick={props.onClick} backgroundColor={props.barColor} padding={'0.2rem'} borderRadius={'5px'}>
        {props.icon && <Icon name={props.icon} width='17' height='17' />}
        {props.description && <CustomText text={props.description} fontWeight='600' color='#0000008e' />}
      </FlexContainer>
      {props.children}
    </div>
  );
}
