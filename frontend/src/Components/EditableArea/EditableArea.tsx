import {useEffect, useRef, useState} from 'react';
import type {EditableAreaProps} from './types';
import CustomText from '../CustomText/CustomText';
import FlexContainer from '../FlexContainer/FlexContainer';
import {Icon} from '../Icon/Icon';

export default function EditableArea(props: EditableAreaProps) {
  const [hasText, setHasText] = useState(false);
  const reference = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reference.current && props.cleanValue === true) {
      reference.current.textContent = '';
      setHasText(false);
    }
  }, [props.cleanValue]);

  return (
    <>
      <div
        ref={reference}
        contentEditable
        style={{
          ...props,
          display: 'flex',
          cursor: 'pointer',
          outline: 'none',
          fontSize: props.fontSize,
        }}
        onFocus={() => props.onFocus?.(true)}
        onInput={(e) => {
          const content = e.currentTarget.textContent ?? '';
          const isEmpty = content.trim().length === 0;
          setHasText(!isEmpty);
          props.onInput?.(isEmpty ? undefined : content);
        }}
      />
      {!hasText && (
        <FlexContainer justifyContent='flex-start' alignItems='flex-start' height='auto' width='auto'  position='absolute' pointerEvents={"none"} direction='row' /* ...jak miałeś... */>
          {props.icon && <Icon name={props.icon} width='25' height='25' />}
          <CustomText pointerEvents='none' text={props.placeholder} fontSize={props.fontSize} color='#000000a6' />
        </FlexContainer>
      )}
    </>
  );
}