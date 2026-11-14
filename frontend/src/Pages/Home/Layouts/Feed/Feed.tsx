import {Outlet} from 'react-router-dom';
import FlexContainer from '../../../../Components/FlexContainer/FlexContainer';



export default function Feed() {
  return (
    <FlexContainer
      width="100%"
      height="98%"
      backgroundColor="white"
      justifyContent="flex-start"
      borderRadius="10px"
      direction="row"
    >
      <FlexContainer width="100%" height="auto" direction="column" alignItems='center'>
        <Outlet />
        {/* <ContentList /> */}
      </FlexContainer>
      {/* <FlexContainer borderLeft="1px solid gray" width="25%" height="100%" backgroundColor="transparent"></FlexContainer> */}
    </FlexContainer>
  );
}
