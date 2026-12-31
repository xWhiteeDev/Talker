import FlexContainer from "../../../../FlexContainer/FlexContainer.tsx";
import type {FriendsByBirthday} from "../../../../../Types/hooks/Interfaces.ts";
import type {ExpandedBirthdayContentProps} from "./types.ts";
import {ExpandedBirthdayMember} from "../ExpandedBirthdayMember/ExpandedBirthdayMember.tsx";

export function ExpandedBirthdayContent(props:ExpandedBirthdayContentProps) {
    return <FlexContainer direction="column" gap={"0.44rem"} justifyContent={"flex-start"} alignItems={"center"} width={"100%"} height={"100%"} backgroundColor={""}>
        {props.data?.map((item:FriendsByBirthday) => <ExpandedBirthdayMember onFocus={()=>props.nav(`/profile/${item.user_id}`)} key={crypto.randomUUID()} fullName={item.full_name} date={item.birth_date} />)}

    </FlexContainer>
}