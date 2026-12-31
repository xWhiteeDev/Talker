import CustomText from "../CustomText/CustomText";
import FlexContainer from "../FlexContainer/FlexContainer";
import type {IconName} from "../Icon";
import {Icon} from "../Icon/Icon";



interface InteractionProps {
    interactionIcon: IconName;
    width: string;
    height: string;
    backgroundColor?: string;
    isInteracted: boolean;
    defaultColor: string;
    interactionColor: string;
    iconWidth?: string;
    count?: number;

    iconHeight?: string;
    iconInteractedColor?: string;
    onAction?: () => void;
}
export default function Interaction(props: InteractionProps) {
    const validNum = (props.count && props.count ? (props.count > 1000 && props.count < 1000000) ? `${(props.count / 1000).toFixed(2)}k` : (props.count > 1000000 ? `${(props.count / 1000000).toFixed(2)}mln` : props.count) : 0);
    return (
        <FlexContainer cursor="pointer" direction="row" gap="0.1rem" alignItems="center" width={props.width} height={props.height} backgroundColor={props.backgroundColor}>
            <Icon onClick={() => props.onAction?.()} name={props.interactionIcon} width={props.iconWidth ?? "25"} height={props.iconHeight ?? "25"} color={props.isInteracted ? props.interactionColor : props.defaultColor} />
            {props.count != null && <CustomText text={validNum} fontWeight="600" fontSize="1.1rem" />}
        </FlexContainer>
    );
}