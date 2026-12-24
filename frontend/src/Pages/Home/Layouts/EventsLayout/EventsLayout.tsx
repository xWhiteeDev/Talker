import FlexContainer from "../../../../Components/FlexContainer/FlexContainer.tsx";
import {EventsList} from "../../Components/EventsList/EventsList.tsx";

export  function EventsLayout() {
    return (
        <FlexContainer
            width="100%"
            height="100%"
            justifyContent="center"
            direction="row"

        >
            <FlexContainer  justifyContent={'center'} backgroundColor={'#f6f6f6'} boxShadow={'1px 2px 2px 1px #00000021'} borderRadius={'10px'} width="17rem"  height="98%" direction="row" alignItems='center'>
            <EventsList/>

            </FlexContainer>
        </FlexContainer>
    );
}
