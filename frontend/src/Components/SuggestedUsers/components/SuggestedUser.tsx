import {isGreaterThan} from "../../../Helpers/helper.ts";
import FlexContainer from "../../FlexContainer/FlexContainer.tsx";
import UserAvatar from "../../User/UserAvatar/UserAvatar.tsx";
import CustomText from "../../CustomText/CustomText.tsx";
import Button from "../../Button/Button.tsx";
import type {SuggestedUserProps} from "../types.ts";

export function SuggestedUser(props:SuggestedUserProps) {
    const hasMutualFriends = isGreaterThan(props.suggestedUserMutualFriendsCount, 0);
    return (
        <FlexContainer width="100%" height="20%" direction="row" alignItems="center">
            <UserAvatar margin="0.45rem" avatarUrl={props.suggestedUserAvatar} height="86%" aspectRatio="1/1" />

            <FlexContainer width="60%" height="80%" direction="column" justifyContent="center">
                <CustomText
                    text={props.suggestedUserFullName}
                    color="black"
                    fontSize={hasMutualFriends ? '1.0rem' : '1.1rem'}
                    bottomBorder={hasMutualFriends ? '1px solid gray' : ''}
                />
                {hasMutualFriends ? (
                    <CustomText text={<b> {props.suggestedUserMutualFriendsCount} Mutual friends</b>} color="black" fontSize="0.8rem" />
                ) : null}
            </FlexContainer>
            <Button
                borderRadius="100%"
                backgroundColor="#3636361c"
                icon="circle_plus"
                withoutShadow
                width="1.5vw"
                aspectRatio="1/1"
                itemsJustifyPosition="center"
                iconAspectRatio="1/1"
            />
        </FlexContainer>
    );
}