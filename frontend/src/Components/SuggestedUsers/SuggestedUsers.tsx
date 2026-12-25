import FlexContainer from "../FlexContainer/FlexContainer";
import {isGreaterThan} from "../../Helpers/helper.ts";
import CustomText from "../CustomText/CustomText.tsx";
import {SuggestedUser} from "./components/SuggestedUser.tsx";
import Window from "../Window/Window.tsx";
import type {SuggestedUsersProps} from "./types.ts";
import {Icon} from "../Icon/Icon.tsx";

export function SuggestedUsers(props:SuggestedUsersProps) {
    const hasSuggestedUsers = props.data && isGreaterThan(props.data.length, 0);
    return (
        <Window icon={'research'} barColor={'rgba(255, 169, 26, 0.7)'} withShadow height="30vh" width="14vw" backgroundColor="#fafafaea" description="Suggested users">
            <FlexContainer
                width="100%"
                justifyContent={hasSuggestedUsers ? 'flex-start' : 'center'}
                alignItems="center"
                gap="0.4rem"
                height="100%"
                direction="column"
            >
                {(hasSuggestedUsers && props.data) ? (
                    props.data.map((u) => (
                        <SuggestedUser key={u.mutual_friend_id} suggestedUserFullName={u.mutual_friend_full_name} suggestedUserAvatar={u.mutual_friend_avatar} suggestedUserUsername={u.mutual_friend_username} suggestedUserId={u.mutual_friend_id} suggestedUserMutualFriendsCount={u.mutual_friends_count}/>
                    ))
                ) : (
                    <FlexContainer width={'100%'} height={'85%'}>
                        <Icon name={'research'} width={'45'} height={'45'}/>
                        <CustomText text="No suggested users detected" fontSize="7rem" fontWeight="600" color="#000000be" />
                    </FlexContainer>
                )}
            </FlexContainer>
        </Window>
    );
}
