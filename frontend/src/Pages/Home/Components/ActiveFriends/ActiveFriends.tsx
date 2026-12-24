import type { ActiveFriendsProps } from './types';

import CustomText from '../../../../Components/CustomText/CustomText';
import FlexContainer from '../../../../Components/FlexContainer/FlexContainer';
import Window from '../../../../Components/Window/Window';



export default function ActiveFriends(props: ActiveFriendsProps) {
  return (
    <Window withShadow height="20vh" width="14vw" backgroundColor="#fafafaea" description="Active friends">
      <FlexContainer
        width="100%"
        justifyContent="center"
        alignItems="center"
        gap="0.4rem"
        height="100%"
        direction="column"
        overflowY="auto"
      >
        {props.children ?? <CustomText text="?" fontSize="7rem" fontWeight="600" color="#000000be" />}
      </FlexContainer>
    </Window>
  );
}
