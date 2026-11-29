import type {TPostVisibility} from "../../../Types/components/PostData";
import CustomText from "../../CustomText/CustomText";
import FlexContainer from "../../FlexContainer/FlexContainer";
import type {IconName} from "../../Icon";
import {Icon} from "../../Icon/Icon";
import UserAvatar from "../UserAvatar/UserAvatar";
import type {UserContentProps} from "./types";

const visibilityIcons: Record<TPostVisibility, IconName> = {public: 'global', friends: 'group', private: 'locked'};


export default function UserContent(props: UserContentProps) {
    return <FlexContainer  minHeight="8vh" gap="1vh" direction="row" justifyContent="flex-start" alignItems="center" width="auto" height="auto" onClick={props.onClick} >
        <UserAvatar avatarUrl={props.avatar} aspectRatio="1/1" height={props.isExtended ? "6.5vh" : '5.5vh'} borderRadius="12px" />
        <FlexContainer width="auto" height="auto" direction="column" justifyContent="center">
            <FlexContainer direction="row" width="fit-content">
                <CustomText text={props.fullName} fontWeight="600" fontSize={props.isExtended ? '1.1rem' : '1.1rem'} />
                {
                    props.relatedUser && <><CustomText text=">>" fontWeight='600' /><CustomText text={props.relatedUser.fullName ?? 'Undefined user'} backgroundColor='gold' padding='0.1rem' borderRadius='10px' onClick={() => props.relatedUser?.fullName && props.relatedUser.onClick()} color="black" fontWeight="600" fontSize="0.9rem" /></>
                }
            </FlexContainer>
            <FlexContainer gap="0.5vh" alignItems="center" width="100%" height="50%" direction="row">
                <CustomText text={props.createdAt} fontWeight="600" fontSize={props.isExtended ? '1.1rem' : '0.9rem'} />
                {props.visibleFor && <Icon name={visibilityIcons[props.visibleFor]} width="20" height="20" />}
            </FlexContainer>
        </FlexContainer>
    </FlexContainer >;
}