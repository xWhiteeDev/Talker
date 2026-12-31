import {getAge} from "../../../../../Pages/Auth/Layouts/Register/registerService.ts";
import FlexContainer from "../../../../FlexContainer/FlexContainer.tsx";
import UserAvatar from "../../../../User/UserAvatar/UserAvatar.tsx";
import {debugAvatar} from "../../../../../Assets/debug.ts";
import CustomText from "../../../../CustomText/CustomText.tsx";
import Button from "../../../../Button/Button.tsx";
import type {ExpandedBirthdayMemberProps} from "./types.ts";

export function ExpandedBirthdayMember(props:ExpandedBirthdayMemberProps) {
    const personAge = getAge(new Date(props.date), new Date());
    return <FlexContainer borderBottom="1px solid gray" gap={"0.4rem"} direction={"row"} alignItems={"center"} justifyContent={"center"} width={"100%"} height={"4rem"} >
        <UserAvatar onClick={props.onFocus} margin={'0.1rem'} avatarUrl={debugAvatar} width={"3rem"} aspectRatio={"1/1"} borderRadius={"15px"}  />
        <CustomText text={`${props.fullName} turned ${personAge} today!`} fontSize={"0.86rem"} fontWeight="500" />

        <Button icon={'birthday'} onClick={props.onFocus} withoutShadow={true} aspectRatio={"1/1"} itemsJustifyPosition={"center"} itemsAlignPosition={"center"} padding={"0.3rem"} borderRadius={"50px"} backgroundColor={'white'}/>
    </FlexContainer>
}