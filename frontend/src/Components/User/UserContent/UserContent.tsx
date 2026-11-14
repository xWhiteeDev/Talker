import type {TPostVisibility} from "../../../Types/components/PostData";
import CustomText from "../../CustomText/CustomText";
import FlexContainer from "../../FlexContainer/FlexContainer";
import type {IconName} from "../../Icon";
import {Icon} from "../../Icon/Icon";
import UserAvatar from "../UserAvatar/UserAvatar";
import type {UserContentProps} from "./types";

const visibilityIcons: Record<TPostVisibility, IconName> = {public: 'global', friends: 'group', private: 'locked'};


export default function UserContent(props: UserContentProps) {
    return <FlexContainer  minHeight="8vh" gap="1vh" direction="row" justifyContent="flex-start" alignItems="center" width="36%" height="13%" >
        <UserAvatar avatarUrl={props.avatar} aspectRatio="1/1" height={props.isExtended ? "8.5vh" : '5.5vh'} isRounded />
        <FlexContainer  width="auto" height="auto" direction="column" justifyContent="center">
            <CustomText text={props.fullName} fontWeight="600" fontSize={props.isExtended ? '1.1rem' : '1.1rem'} />
            <FlexContainer gap="0.5vh" alignItems="center" width="100%" height="50%" direction="row">
                <CustomText text={props.createdAt} fontWeight="600" fontSize={props.isExtended ? '1.1rem' : '0.8rem'} />
                {props.visibleFor && <Icon name={visibilityIcons[props.visibleFor]} width="20" height="20" />}
            </FlexContainer>
        </FlexContainer>
    </FlexContainer >
}