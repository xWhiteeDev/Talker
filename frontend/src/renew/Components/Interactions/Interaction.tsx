import CustomText from "../CustomText/CustomText";
import FlexContainer from "../FlexContainer/FlexContainer";
import type {IconName} from "../Icon";
import {Icon} from "../Icon/Icon";



interface IInteractionProps {
    interactionIcon: IconName;
    width: string;
    height: string;
    backgroundColor?: string;
    isInteracted: boolean;
    defaultInteractionColor: string;
    iconColor?: string;
    iconWidth?: string;
    count?: number;

    iconHeight?: string;
    iconInteractedColor?: string;
    onAction?: () => void;
}
export default function Interaction(props: IInteractionProps) {
    return (
        <FlexContainer direction="row" alignItems="center" width={props.width} height={props.height} backgroundColor={props.backgroundColor}>
            <Icon onClick={() => props.onAction?.()} name={props.interactionIcon} width={props.iconWidth ?? "25"} height={props.iconHeight ?? "25"} color={props.isInteracted ? (props.iconInteractedColor ?? props.defaultInteractionColor) : 'rgba(0, 0, 0, 0.96)'} />
            <CustomText text={props.count} fontWeight="600" fontSize="1.1rem" />
        </FlexContainer>
    );
}