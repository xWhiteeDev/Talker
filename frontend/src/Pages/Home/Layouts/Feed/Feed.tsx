import {Outlet} from 'react-router-dom';
import FlexContainer from '../../../../Components/FlexContainer/FlexContainer';

export default function Feed() {
  return (
    <FlexContainer
      width="100%"
      height="100%"
      justifyContent="flex-start"
      direction="row"
    >
      <FlexContainer width="100%" height="auto" direction="row" alignItems='flex-start'>
        <Outlet />
    
      </FlexContainer>
    </FlexContainer>
  );
}
