import {useState} from 'react';
import type {IEditableAreaProps} from './types';
import CustomText from '../CustomText/CustomText';
import FlexContainer from '../FlexContainer/FlexContainer';
import {Icon} from '../Icon/Icon';

export default function EditableArea(props: IEditableAreaProps) {
  const [text, setText] = useState<string | undefined>(undefined);
  const [isActive, setIsActive] = useState<boolean>(false);
  return (
    <>
      <div
        contentEditable
        style={{
          ...props,
          display: 'flex',
          cursor: 'pointer',
          outline: 'none',
          fontSize: props.fontSize,
        }}
        onFocus={() => {
          setIsActive(true);
          if (props.onFocus) props.onFocus(true);
        }}
        onInput={(e) => {
          const content = e.currentTarget.textContent;
          if (content.trim().length === 0) {
            setText(undefined);
            if (props.onInput) props.onInput(undefined);

            return;
          }
          setText(content);
          if (props.onInput) props.onInput(content);

        }}
      ></div>
      {((!text || !isActive) &&
        <FlexContainer justifyContent='flex-start' alignItems='flex-start' height='auto' width='100%' position='absolute' pointerEvents={"none"} direction='row'>
          {props.icon && <Icon name={props.icon} width='25' height='25' />}
          <CustomText
            pointerEvents="none"
            text={props.placeholder}
            fontSize={props.fontSize}
          />
        </FlexContainer>
      )}

    </>

  );
}
