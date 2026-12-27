import type {FriendRequestsProps} from "./types.ts";
import CustomText from "../../CustomText/CustomText.tsx";
import FlexContainer from "../../FlexContainer/FlexContainer.tsx";
import Window from "../../Window/Window.tsx";
import {Icon} from "../../Icon/Icon.tsx";
import {ExpandedFriendRequests} from "./components/ExpandedFriendRequests/ExpandedFriendRequests.tsx";
export function QuickFriendRequests(props: FriendRequestsProps) {
    return (<Window  withShadow={true} barColor={'rgba(167, 141, 206, 0.7)'}
                    onClick={(props.data && props.data.length > 0) ? props.onFocus : undefined} cursor={"pointer"}
                    icon="connections" flexDirection="column" display="flex" description="Quick friend requests"
                    width={"90%"} backgroundColor="white" minHeight={"7vh"} height={'auto'} maxHeight={"35vh"}>
        {
            props.isExpanded ?
                <ExpandedFriendRequests onDecline={props.onDecline} onAccept={props.onAccept} data={props.data}
                                        nav={props.nav}/> :
                <FlexContainer width="auto" height="95%" alignItems="center" justifyContent="center">
                    <Icon name="connections" width="35" height="35"/>
                    {(!props.data || props.data.length < 1) &&
                        <CustomText text="Awaiting for requests" fontWeight="600" fontSize={"1.2rem"}/>}
                    {(props.data && props.data.length > 0) &&
                        <CustomText text={`You have ${props.data.length} requests!`} fontWeight="600"
                                    fontSize={"1.2rem"}/>}
                </FlexContainer>
        }
    </Window>)
}