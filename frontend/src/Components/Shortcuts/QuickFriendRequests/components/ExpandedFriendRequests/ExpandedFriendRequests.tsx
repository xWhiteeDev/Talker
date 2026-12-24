import type {ExpandedFriendRequestsProps} from "./types.ts";
import FlexContainer from "../../../../FlexContainer/FlexContainer.tsx";
import {ExpandedFriendRequestsMember} from "../ExpandedFriendRequestsMember/ExpandedFriendRequestsMember.tsx";

export function ExpandedFriendRequests(props:ExpandedFriendRequestsProps) {
    return (
        <FlexContainer width="100%" direction={"column"} gap={"0.4rem"} alignItems="flex-start" justifyContent="center"   height={"auto"} maxHeight={"35vh"}>
            {
                props.data?.map((d=><ExpandedFriendRequestsMember onAccept={props.onAccept} onDecline={props.onDecline} onFocus={()=>props.nav(`/profile/${d.id}`)} key={crypto.randomUUID()} fullName={d.full_name} avatar={d.avatar} id={d.id}/>))
            }

        </FlexContainer>
    )
}