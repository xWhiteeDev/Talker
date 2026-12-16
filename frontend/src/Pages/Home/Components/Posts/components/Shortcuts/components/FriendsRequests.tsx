import Window from "../../../../../../../Components/Window/Window.tsx";
import FlexContainer from "../../../../../../../Components/FlexContainer/FlexContainer.tsx";
import {Icon} from "../../../../../../../Components/Icon/Icon.tsx";
import CustomText from "../../../../../../../Components/CustomText/CustomText.tsx";
import type {PendingRelation} from "../../../../../../../Types/hooks/Interfaces.ts";
import UserAvatar from "../../../../../../../Components/User/UserAvatar/UserAvatar.tsx";
import {debugAvatar} from "../../../../../../../Assets/debug.ts";
import Button from "../../../../../../../Components/Button/Button.tsx";
import type {NavigateFunction} from "react-router-dom";

interface FriendRequestsProps {
    data: PendingRelation[] | undefined;
    isExpanded?:boolean;
    onFocus:()=>void;
    nav:NavigateFunction;
    onAccept:(id:number)=>boolean
    onDecline:(id:number)=>boolean
}

export default function FriendsRequests(props:FriendRequestsProps) {
    return <Window onClick={(props.data && props.data.length > 0) ? props.onFocus : undefined} cursor={"pointer"}  icon="connections" flexDirection="column" display="flex" description="Quick friend requests"
                width={"90%"} backgroundColor="white" minHeight={"7vh"} height={'auto'} maxHeight={"35vh"}>
        {
            props.isExpanded ? <ExpandedFriendRequests onDecline={props.onDecline} onAccept={props.onAccept} data={props.data} nav={props.nav}/> :
            <FlexContainer width="auto" height="95%" alignItems="center" justifyContent="center">
                <Icon name="connections" width="35" height="35"/>
                {(!props.data || props.data.length < 1) &&
                    <CustomText text="Wait for requests" fontWeight="600" fontSize={"1.2rem"}/>}
                {(props.data && props.data.length > 0) &&
                    <CustomText text={`You have ${props.data.length} requests!`} fontWeight="600" fontSize={"1.2rem"}/>}
            </FlexContainer>
        }
        </Window>
}

interface  ExpandedFriendRequestsProps {
    data:PendingRelation[] | undefined;
    nav:NavigateFunction;
    onAccept:(id:number)=>boolean
    onDecline:(id:number)=>boolean
}
function ExpandedFriendRequests(props:ExpandedFriendRequestsProps) {
    return (
        <FlexContainer width="100%" direction={"column"} gap={"0.4rem"} alignItems="flex-start" justifyContent="center"   height={"auto"} maxHeight={"35vh"}>
            {
                props.data?.map((d=><ExpandedFriendRequestsMember onAccept={props.onAccept} onDecline={props.onDecline} onFocus={()=>props.nav(`/profile/${d.id}`)} key={crypto.randomUUID()} fullName={d.full_name} avatar={debugAvatar} id={d.id}/>))
            }

        </FlexContainer>
    )
}

interface ExpandedFriendRequestsMemberProps {
    fullName:string;
    avatar:string;
    id:number;
    onFocus:()=>void;
    onAccept:(id:number)=>boolean
    onDecline:(id:number)=>boolean
}

function ExpandedFriendRequestsMember(props:ExpandedFriendRequestsMemberProps) {
    return (
        <FlexContainer width="98%" height={"3.2rem"} borderBottom={'1px solid gray'} alignItems="center" direction={"row"} justifyContent="flex-start" >
            <UserAvatar avatarUrl={props.avatar} onClick={props.onFocus}  aspectRatio={"1/1"} borderRadius={'15px'} height={"3rem"}/>
            <FlexContainer padding={"0.5rem"} width="65%" height={"100%"} justifyContent="flex-start" alignItems="center">
                <CustomText text={props.fullName}/>
            </FlexContainer>
            <FlexContainer width="21%" height={"100%"} justifyContent="center"  alignItems="center"  direction={"row"}>
                <Button icon={'accept'} onClick={()=> {
                  props.onAccept(props.id);
                }} iconAspectRatio={'1/1'} aspectRatio={"1/1"}  backgroundColor={'#0000'} iconHeight={'3rem'} height={"2rem"} borderRadius={"50px"}  withoutShadow={true} itemsAlignPosition={"center"} itemsJustifyPosition={"center"} iconColor={'black'} />
                <Button icon={'remove'} onClick={()=> props.onDecline(props.id)} aspectRatio={"1/1"} border={"2px solid black"} backgroundColor={'#0000'} height={"1.5rem"} borderRadius={"50px"}  withoutShadow={true} iconColor={'black'} iconHeight={"1.1rem"} iconAspectRatio={'1/1'} itemsJustifyPosition={"center"} itemsAlignPosition={"center"} />
            </FlexContainer>

        </FlexContainer>
    )
}