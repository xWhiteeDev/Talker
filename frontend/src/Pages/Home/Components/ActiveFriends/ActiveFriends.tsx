import type { ActiveFriendsProps } from './types';
import FlexContainer from '../../../../Components/FlexContainer/FlexContainer';
import Window from '../../../../Components/Window/Window';
import {ActiveFriend} from "../../../../Components/ActiveFriend/ActiveFriend.tsx";
import {Icon} from "../../../../Components/Icon/Icon.tsx";
import CustomText from "../../../../Components/CustomText/CustomText.tsx";



export default function ActiveFriends(props: ActiveFriendsProps) {
  return (
    <Window barColor={'#c5efb6'} icon={'internet'} withShadow height="20vh" width="14vw" backgroundColor="#fafafaea" description="Active friends">
      <FlexContainer
        width="100%"
        padding={'0.2rem'}
        justifyContent="flex-start"
        alignItems="center"
        gap="0.3rem"
        maxHeight={'90%'}
        height="100%"
        direction="column"
        overflowY="auto"

      >
          {
              props.data && props.data.length > 0 && props.data.map(af=> <ActiveFriend key={af.active_friend_id} fullName={af.active_friend_full_name} avatar={af.active_friend_avatar} username={af.active_friend_username} id={af.active_friend_id}/>)
          }

          {(!props.data || props.data.length === 0) &&
              <FlexContainer direction={'column'} width={'100%'} height={'100%'} alignItems={'center'} justifyContent={'center'}>
                  <Icon name={'internet'} width={'35'} height={'35'} />
                  <CustomText text={'Awaiting for active friends...'} textAlign={'center'}/>
              </FlexContainer>
          }


      </FlexContainer>
    </Window>
  );
}


