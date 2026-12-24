import {Outlet} from 'react-router-dom';
import FlexContainer from '../../../../Components/FlexContainer/FlexContainer';

export default function Feed() {
  return (
    <FlexContainer
      width="100%"
      height="100%"
      justifyContent="flex-start"
      alignItems={'flex-start'}
      direction="row"

    >
      <FlexContainer width="100%"  justifyContent={'flex-start'}  height="98%" direction="row" alignItems='flex-start'>
        <Outlet />

      </FlexContainer>
    </FlexContainer>
  );
}
