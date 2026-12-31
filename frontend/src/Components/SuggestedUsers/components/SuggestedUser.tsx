import {isGreaterThan} from "../../../Helpers/helper.ts";
import FlexContainer from "../../FlexContainer/FlexContainer.tsx";
import UserAvatar from "../../User/UserAvatar/UserAvatar.tsx";
import CustomText from "../../CustomText/CustomText.tsx";
import Button from "../../Button/Button.tsx";
import type {SuggestedUserProps} from "../types.ts";

export function SuggestedUser(props:SuggestedUserProps) {
    const hasMutualFriends = isGreaterThan(props.suggestedUserMutualFriendsCount, 0);
    return (
        <FlexContainer width="98%" gap={'0.2rem'} borderRadius={'10px'} margin={'0.1rem'} height="20%" direction="row" alignItems="center" justifyContent={'center'} backgroundColor={'#ececec'}>
            <UserAvatar borderRadius={'15px'} avatarUrl={props.suggestedUserAvatar} height="70%" aspectRatio="1/1" onClick={()=> props.navigate(`/profile/${props.suggestedUserId}`)} />

            <FlexContainer width="60%" height="80%" direction="column" justifyContent="center">
                <CustomText
                    text={props.suggestedUserFullName}
                    color="black"
                    fontSize={hasMutualFriends ? '1.0rem' : '1.1rem'}
                    bottomBorder={hasMutualFriends ? '1px solid gray' : ''}
                    fontWeight={'600'}
                    onClick={()=>props.navigate(`/profile/${props.suggestedUserId}`)}
                />
                {hasMutualFriends ? (
                    <CustomText text={<b> {props.suggestedUserMutualFriendsCount} Mutual friends</b>} color="rgb(111 111 111 / 0.9)" fontWeight={'600'} fontSize="0.8rem" />
                ) : null}
            </FlexContainer>
            <Button
                borderRadius="100%"
                backgroundColor="#00000000"
                icon="circle_plus"
                iconHeight={'35'}
                withoutShadow
                width="1.5vw"
                aspectRatio="1/1"
                itemsJustifyPosition="center"
                iconAspectRatio="1/1"
                onClick={async()=> props.handleSendInvite(props.suggestedUserId)}
            />
        </FlexContainer>
    );
}