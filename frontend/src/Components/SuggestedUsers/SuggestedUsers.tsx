import FlexContainer from "../FlexContainer/FlexContainer";
import {isGreaterThan} from "../../Helpers/helper.ts";
import CustomText from "../CustomText/CustomText.tsx";
import {SuggestedUser} from "./components/SuggestedUser.tsx";
import Window from "../Window/Window.tsx";
import type {SuggestedUsersProps} from "./types.ts";
import {Icon} from "../Icon/Icon.tsx";
import useFriends from "../../Hooks/useFriends.tsx";

export function SuggestedUsers(props:SuggestedUsersProps) {
    const {sendInvite} = useFriends()
    const hasSuggestedUsers = props.data && isGreaterThan(props.data.length, 0);
    return (
        <Window icon={'research'} barColor={'rgba(255, 169, 26, 0.7)'} withShadow height="30vh" width="14vw" backgroundColor="#fafafaea" description={`Suggested users [${props.data?.length}]`}>
            <FlexContainer
                width="100%"
                justifyContent={hasSuggestedUsers ? 'flex-start' : 'center'}
                alignItems="center"
                gap="0.2rem"
                maxHeight={'27vh'}
                height="100%"
                overflowY={'auto'}
                direction="column"
            >


                {(hasSuggestedUsers && props.data && props.data.length > 0) ? (
                    props.data.map((u) => (
                        <SuggestedUser handleSendInvite={sendInvite.mutateAsync} navigate={props.navigate} key={u.mutual_friend_id} suggestedUserFullName={u.mutual_friend_full_name} suggestedUserAvatar={u.mutual_friend_avatar} suggestedUserUsername={u.mutual_friend_username} suggestedUserId={u.mutual_friend_id} suggestedUserMutualFriendsCount={u.mutual_friends_count}/>
                    ))
                ) : (
                    <FlexContainer width={'100%'} height={'45%'}  justifyContent={'flex-start'} alignItems={'center'} direction={'column'}>
                        <Icon name={'research'} width={'55'} height={'55'}/>
                        <CustomText textAlign={'center'} text="No suggested users detected" fontSize="1.4rem" fontWeight="600" color="black" />
                    </FlexContainer>
                )}
            </FlexContainer>
        </Window>
    );
}
