import Window from "../../Window/Window.tsx";
import FlexContainer from "../../FlexContainer/FlexContainer.tsx";
import CustomText from "../../CustomText/CustomText.tsx";
import type {BirthdayProps} from "./types.ts";
import {ExpandedBirthdayContent} from "./Components/ExpandedBirthdayContent/ExpandedBirthdayContent.tsx";

export function Birthday(props:BirthdayProps) {
    return <Window withShadow={true} barColor={'rgba(114, 177, 203, 0.7)'} onClick={props.onFocus} flexDirection={'column'} icon={'birthday'} description={'Birthdays'}  cursor={"pointer"}  width="90%" borderRadius="15px" backgroundColor="white" height={props.isExpanded ? '25rem' : 'auto'} padding="0.5rem" justifyContent="center" alignItems="center" maxHeight={"35rem"}>
        {(props.isExpanded && props.data && props.data.length > 0) ? <ExpandedBirthdayContent nav={props.nav} data={props.data} /> :<>
            <FlexContainer direction="column" onClick={props.onFocus} >
                {
                    (!props.data || props.data.length < 1) && <CustomText text="None of your friends has a birthday today" fontSize={"0.96rem"} fontWeight="600" />
                }
                {
                    props.data && props.data.length > 0 && <CustomText text={`Your friends have birthday's today - Wish them!`} fontSize={"0.96rem"} fontWeight="600" />
                }
            </FlexContainer>
        </>
        }
    </Window>
}