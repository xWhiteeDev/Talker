import type {TFlexDirection, TFlexPosition} from "../../Types/Unions";
import CustomText from "../CustomText/CustomText";
import FlexContainer from "../FlexContainer/FlexContainer";
import {Icon} from "../Icon/Icon";

type TDimensions = {width: string; height: string;};
type TDescriptionBehaveiour = 'bottom' | 'top' | 'right' | 'left';

interface ServiceLogoProps {
    description?: string;
    descriptionFontSize?: string;
    descriptionColor?: string;
    descriptionBehaviour?: TDescriptionBehaveiour;
    serviceLogoDimensions: TDimensions;
    serviceLogoColor?: string;
}


interface FlexBehaviorObject {
    direction: TFlexDirection;
    alignItems: TFlexPosition;
    justifyContent: TFlexPosition;
}

interface BehaviourOptions<T> {
    elements: T;
    flexBehaviour: FlexBehaviorObject;
}

export default function ServiceLogo(props: ServiceLogoProps) {
    const rawElements = [<Icon name="talker" width={props.serviceLogoDimensions.width} height={props.serviceLogoDimensions.height} />, props.description ? <CustomText fontWeight="600" text={props.description} fontSize={props.descriptionFontSize ?? '1.2rem'} color={props.descriptionColor ?? '#000000'} /> : null];

    const mappedElementArraysBasedOnBehaviour: Record<TDescriptionBehaveiour, BehaviourOptions<typeof rawElements>> = {
        'right': {elements: [...rawElements], flexBehaviour: {direction: 'row', alignItems: 'center', justifyContent: 'flex-start'}},
        'left': {elements: rawElements.toReversed(), flexBehaviour: {direction: 'row', alignItems: 'center', justifyContent: 'flex-start'}},
        'top': {elements: rawElements.toReversed(), flexBehaviour: {direction: 'column', justifyContent: 'flex-start', alignItems: 'flex-start'}},
        'bottom': {elements: [...rawElements], flexBehaviour: {direction: 'column', justifyContent: 'center', alignItems: 'center'}}
    };

    return <FlexContainer {...mappedElementArraysBasedOnBehaviour[props.descriptionBehaviour ?? 'right'].flexBehaviour}>{mappedElementArraysBasedOnBehaviour[props.descriptionBehaviour ?? 'right'].elements.map(el => el)}</FlexContainer>;

}


