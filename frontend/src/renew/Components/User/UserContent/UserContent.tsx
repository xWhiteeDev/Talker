import type {TPostVisibility} from "../../../../types/components/IPost";
import CustomText from "../../CustomText/CustomText";
import FlexContainer from "../../FlexContainer/FlexContainer";
import type {IconName} from "../../Icon";
import {Icon} from "../../Icon/Icon";
import UserAvatar from "../UserAvatar/UserAvatar";
import type {IUserContentProps} from "./types";

const visibilityIcons: Record<TPostVisibility, IconName> = {public: 'global', friends: 'group', private: 'locked'};


export default function UserContent(props: IUserContentProps) {
    return <FlexContainer minHeight="8vh" gap="1vh" direction="row" justifyContent="flex-start" alignItems="center" width="36%" height="13%" >
        <UserAvatar avatarUrl={props.avatar} aspectRatio="1/1" height="5.5vh" isRounded />
        <FlexContainer width="auto" height="70%" direction="column" justifyContent="center">
            <CustomText text={props.fullName} fontWeight="600" />
            <FlexContainer gap="0.5vh" alignItems="center" width="100%" height="50%" direction="row">
                <CustomText text={props.createdAt} fontWeight="600" />
                {props.visibleFor && <Icon name={visibilityIcons[props.visibleFor]} width="20" />}
            </FlexContainer>
        </FlexContainer>
    </FlexContainer >;
}