import CustomText from '../CustomText/CustomText';
import FlexContainer from '../FlexContainer/FlexContainer';
import {Icon} from '../Icon/Icon';
import type {WindowProps} from './types';
import style from './Window.module.css';

export default function Window(props: WindowProps) {
  return (
    <div className={style.container} style={{...props, boxShadow: props.withShadow ? '2px 3px 7px #00000033' : ''}}>
      <FlexContainer alignItems='center'>
        {props.icon && <Icon name={props.icon} width='17' height='17' />}
        {props.description && <CustomText text={props.description} fontWeight='300' color='#0000008e' />}
      </FlexContainer>
      {props.children}
    </div>
  );
}
