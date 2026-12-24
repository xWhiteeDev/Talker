import FlexContainer from "../../../../FlexContainer/FlexContainer.tsx";
import type {ExpandedFriendRequestsMemberProps} from "./types.ts";
import UserAvatar from "../../../../User/UserAvatar/UserAvatar.tsx";
import CustomText from "../../../../CustomText/CustomText.tsx";
import Button from "../../../../Button/Button.tsx";

export function ExpandedFriendRequestsMember(props:ExpandedFriendRequestsMemberProps) {
    return (
        <FlexContainer width="98%" height={"3.2rem"} borderBottom={'1px solid gray'} alignItems="center" direction={"row"} justifyContent="flex-start" >
            <UserAvatar avatarUrl={props.avatar} onClick={props.onFocus}  aspectRatio={"1/1"} borderRadius={'15px'} height={"3rem"}/>
            <FlexContainer padding={"0.5rem"} width="65%" height={"100%"} justifyContent="flex-start" alignItems="center">
                <CustomText text={props.fullName}/>
            </FlexContainer>
            <FlexContainer width="21%" height={"100%"} justifyContent="center"  alignItems="center"  direction={"row"}>
                <Button icon={'accept'} onClick={async ()=> {
                    await props.onAccept(props.id);
                }} iconAspectRatio={'1/1'} aspectRatio={"1/1"}  backgroundColor={'#0000'} iconHeight={'3rem'} height={"2rem"} borderRadius={"50px"}  withoutShadow={true} itemsAlignPosition={"center"} itemsJustifyPosition={"center"} iconColor={'black'} />
                <Button icon={'remove'} onClick={()=> props.onDecline(props.id)} aspectRatio={"1/1"} border={"2px solid black"} backgroundColor={'#0000'} height={"1.5rem"} borderRadius={"50px"}  withoutShadow={true} iconColor={'black'} iconHeight={"1.1rem"} iconAspectRatio={'1/1'} itemsJustifyPosition={"center"} itemsAlignPosition={"center"} />
            </FlexContainer>

        </FlexContainer>
    )
}