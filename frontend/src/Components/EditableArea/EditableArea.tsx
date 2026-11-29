import {useEffect, useRef, useState} from "react";
import style from './EditableArea.module.css';
export interface EditableAreaProps {
    placeholder: string;
    fontSize?: string;
    onText?: (value: string) => void;
    value: string;
    onAdd?: (el: HTMLDivElement | null) => void;
    shouldReset?: boolean;

}


export default function EditableArea(props: EditableAreaProps) {
    const reference = useRef<HTMLDivElement>(null);
    if (props.shouldReset === true && reference.current) {
        reference.current.textContent = '';
        reference.current.dataset.empty = 'true';
    }
    return <div ref={reference}
        contentEditable='plaintext-only'
        data-empty={`true`}
        data-placeholder={props.placeholder}
        onInput={(el) => {
            const text = el.currentTarget.textContent ?? '';
            el.currentTarget.dataset.empty = String(!text.trim());
            props.onText?.(text);
        }}
        style={{marginLeft: '5px', outline: 'none', inset: 'none', minHeight: '2.35lh', border: 'none', fontSize: props.fontSize, width: '97%', overflowY: 'auto', height: 'auto', maxHeight: '25vh'}} />;



};