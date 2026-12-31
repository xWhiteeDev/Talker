import FlexContainer from '../../../../Components/FlexContainer/FlexContainer';
import ActiveFriends from '../../Components/ActiveFriends/ActiveFriends';
import Trends from '../../Components/Trends/Trends';
import {useSide} from "../../../../Hooks/useSide.tsx";
import {SuggestedUsers} from "../../../../Components/SuggestedUsers/SuggestedUsers.tsx";
import type {SideLayoutProps} from "./types.ts";



export default function SideLayout(props:SideLayoutProps) {
    const {suggestedUsers,activeFriends} = useSide()
  return (
    <FlexContainer justifyContent="flex-start" gap='3%' alignItems='center' direction='column' width="8vw" height="100%">
      <SuggestedUsers navigate={props.navigate} data={suggestedUsers.data} />
      <ActiveFriends data={activeFriends.data}/>
      <Trends/>
    </FlexContainer>
  );
}
