import CustomText from "../../../../../Components/CustomText/CustomText";
import FlexContainer from "../../../../../Components/FlexContainer/FlexContainer";
import {Icon} from "../../../../../Components/Icon/Icon";
import Window from "../../../../../Components/Window/Window";

export default function Shortcuts() {
    return <FlexContainer gap="1vh" width="100%" height="100%" padding="0.5rem" direction="column" alignItems="center">
        <FlexContainer direction="row" width="95%" borderRadius="15px" backgroundColor="white" height="auto" padding="0.5rem" justifyContent="center" alignItems="center">
            <Icon name="birthday" aspectRatio="1/1" height="35" width="35" />

            <FlexContainer direction="column" >
                <CustomText text="Your friends have birthday today!" fontSize={"1rem"} fontWeight="600" />
            </FlexContainer>
        </FlexContainer>
        <Window icon="connections" flexDirection="column" display="flex" description="Quick friend requests" width={"90%"} backgroundColor="white" minHeight={"10vh"} height={'auto'} maxHeight={"20vh"}>
            <FlexContainer width="auto" height="95%" alignItems="center" justifyContent="center" >
                <Icon name="connections" width="35" height="35" />
                <CustomText text="Wait for requests" fontWeight="600" fontSize={"1.45rem"} />
            </FlexContainer>
        </Window>
        <Window icon="events" flexDirection="column" display="flex" description="Important global events" width={"90%"} backgroundColor="white" minHeight={"26vh"} height={'26vh'} maxHeight={"26vh"}>
            <FlexContainer width="auto" height="95%" alignItems="center" justifyContent="center" >
                <Icon name="events" width="35" height="35" />
                <CustomText text="No important events today" fontWeight="600" fontSize={"1.4rem"} />
            </FlexContainer>
        </Window>
        <Window icon="clock" flexDirection="column" display="flex" description="Favorite profiles" width={"90%"} backgroundColor="white" minHeight={"26vh"} height={'26vh'} maxHeight={"26vh"}>
            <FlexContainer width="auto" height="95%" alignItems="center" justifyContent="center" >
                <Icon name="clock" width="35" height="35" />
                <CustomText text="No recent profiles" fontWeight="600" fontSize={"1.4rem"} />
            </FlexContainer>
        </Window>
        <Window icon="pin" flexDirection="column" display="flex" description="Pined post" width={"90%"} backgroundColor="white" minHeight={"12vh"} height={'12vh'} maxHeight={"12vh"}>
            <FlexContainer width="auto" height="95%" alignItems="center" justifyContent="center" >
                <Icon name="pin" width="35" height="35" />
                <CustomText text="No pinned posts" fontWeight="600" fontSize={"1.4rem"} />
            </FlexContainer>
        </Window>
    </FlexContainer>;
}