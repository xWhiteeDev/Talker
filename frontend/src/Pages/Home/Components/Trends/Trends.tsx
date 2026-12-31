import Window from "../../../../Components/Window/Window";
import FlexContainer from "../../../../Components/FlexContainer/FlexContainer.tsx";
import {Icon} from "../../../../Components/Icon/Icon.tsx";
import CustomText from "../../../../Components/CustomText/CustomText.tsx";

export default function Trends() {
    return <Window icon={'trend'} barColor={'rgba(255, 129, 8, 0.82)'} withShadow height="30vh" width="14vw" backgroundColor="#fafafaea" description="Trending hashtags">
        <FlexContainer width={"100%"} height={"100%"} direction={'column'} alignItems={'center'} justifyContent={'center'}>
            <Icon name={'settings'} width={'35'} height={'35'}/>
            <CustomText text={'Work in progress'}/>
        </FlexContainer>
    </Window>;
}