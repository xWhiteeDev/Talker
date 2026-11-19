import FlexContainer from '../../../../Components/FlexContainer/FlexContainer';
import ActiveFriends from '../../Components/ActiveFriends/ActiveFriends';
import SuggestedPeople from '../../Components/SuggestedPeople/SuggestedPeople';
import Trends from '../../Components/Trends/Trends';

export default function SideLayout() {
  return (
    <FlexContainer justifyContent="flex-start" gap='3%' alignItems='flex-end' direction='column' width="80%" height="100%">
      <SuggestedPeople />
      <ActiveFriends></ActiveFriends>
      <Trends/>
    </FlexContainer>
  );
}
