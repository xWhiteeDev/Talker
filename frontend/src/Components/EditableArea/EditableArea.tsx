import {useEffect, useRef, useState} from "react";
export interface EditableAreaProps {
    placeholder: string;
    fontSize?: string;
    onText?: (value: string) => void;
    value: string;
    onEnter?: () => void;

}


//KNOWED BUG! I KNOW ABOUT BUGGY CURSOR! IT WILL BE FIXED IN FUTURE! 
//KNOWED BUG! I KNOW ABOUT BUGGY CURSOR! IT WILL BE FIXED IN FUTURE! 
//KNOWED BUG! I KNOW ABOUT BUGGY CURSOR! IT WILL BE FIXED IN FUTURE! 
//KNOWED BUG! I KNOW ABOUT BUGGY CURSOR! IT WILL BE FIXED IN FUTURE! 
//KNOWED BUG! I KNOW ABOUT BUGGY CURSOR! IT WILL BE FIXED IN FUTURE! 

export default function EditableArea(props: EditableAreaProps) {
    const reference = useRef<HTMLDivElement>(null);
    const [isActive, setAsActive] = useState<boolean>(false);
    useEffect(() => {
        if (reference.current) {
            const text = reference.current.textContent;
            if (isActive) {
                if (text.trim().length == 0 || text.trim() === '') {
                    reference.current.textContent = props.placeholder;
                } else {
                    reference.current.textContent = props.value;
                }

            }
            else {
                if (text.trim().length === 0) {
                    reference.current.textContent = props.placeholder;
                }
            }

        }
    }, [isActive]);
    return <div
        ref={reference}
        contentEditable='plaintext-only'
        onFocus={() => setAsActive(true)}
        onBlur={() => setAsActive(false)}
        onKeyDown={(ev) => {
            if (ev.key.toLowerCase() === 'enter') {
                if (props.onEnter) {props.onEnter();};
            }
        }}
        style={{alignContent: 'safe center', marginLeft: '5px', outline: 'none', inset: 'none', minHeight: '2.35lh', border: 'none', fontSize: props.fontSize, width: '97%', overflowY: 'auto', height: 'auto', maxHeight: '25vh'}}
        onInput={(el) => {
            const text = el.currentTarget.textContent;
            if (!text.trim()) {
                setAsActive(text.trim() == '');
            }
            props.onText && props.onText(text);
        }}>

    </div>;
}