import FlexContainer from "../../../../../../../Components/FlexContainer/FlexContainer.tsx";
import CustomText from "../../../../../../../Components/CustomText/CustomText.tsx";
import type {FriendsByBirthday} from "../../../../../../../Types/hooks/Interfaces.ts";
import UserAvatar from "../../../../../../../Components/User/UserAvatar/UserAvatar.tsx";
import {debugAvatar} from "../../../../../../../Assets/debug.ts";
import Button from "../../../../../../../Components/Button/Button.tsx";
import {getAge} from "../../../../../../Auth/Layouts/Register/registerService.ts";
import type  {NavigateFunction} from "react-router-dom";
import Window from "../../../../../../../Components/Window/Window.tsx";


interface BirthdayProps {
    data: FriendsByBirthday[] | undefined;
    reload: (type:string) => void;
    onFocus:()=>void;
    isExpanded?:boolean;
    nav:NavigateFunction;
}

export default function Birthday(props:BirthdayProps) {
    return <Window onClick={props.onFocus} flexDirection={'column'} icon={'birthday'} description={'Birthdays'}  cursor={"pointer"}  width="95%" borderRadius="15px" backgroundColor="white" height={props.isExpanded ? '25rem' : 'auto'} padding="0.5rem" justifyContent="center" alignItems="center" maxHeight={"35rem"}>
        {(props.isExpanded && props.data && props.data.length > 0) ? <ExpandedBirthdayContent nav={props.nav} data={props.data} /> :<>
        <FlexContainer direction="column" onClick={props.onFocus} >
            {
                (!props.data || props.data.length < 1) && <CustomText text="None of your friends have birthday today" fontSize={"0.96rem"} fontWeight="600" />
            }
            {
                props.data && props.data.length > 0 && <CustomText text={`Your friends have birthday's today - Wish them!`} fontSize={"0.96rem"} fontWeight="600" />
            }
        </FlexContainer>
        </>
        }
    </Window>
}

interface  ExpandedBirthdayContentProps {
    data: FriendsByBirthday[] | undefined;
    nav:NavigateFunction
}
function ExpandedBirthdayContent(props:ExpandedBirthdayContentProps) {
    return <FlexContainer direction="column" gap={"0.44rem"} justifyContent={"flex-start"} alignItems={"center"} width={"100%"} height={"100%"} backgroundColor={""}>
        {props.data?.map((item:FriendsByBirthday) => <ExpandedBirthdayMember onFocus={()=>props.nav(`/profile/${item.user_id}`)} key={crypto.randomUUID()} fullName={item.full_name} date={item.birth_date} />)}

    </FlexContainer>
}
interface ExpandedBirthdayMemberProps {
    fullName:string;
    date:string
    onFocus:()=>void;
}

function ExpandedBirthdayMember(props:ExpandedBirthdayMemberProps) {
    const personAge = getAge(new Date(props.date), new Date());
    return <FlexContainer borderBottom="1px solid gray" gap={"0.4rem"} direction={"row"} alignItems={"center"} justifyContent={"center"} width={"100%"} height={"4rem"} >
        <UserAvatar onClick={props.onFocus} margin={'0.1rem'} avatarUrl={debugAvatar} width={"3rem"} aspectRatio={"1/1"} borderRadius={"15px"}  />
        <CustomText text={`${props.fullName} turned ${personAge} today!`} fontSize={"0.86rem"} fontWeight="500" />

        <Button icon={'birthday'} onClick={props.onFocus} withoutShadow={true} aspectRatio={"1/1"} itemsJustifyPosition={"center"} itemsAlignPosition={"center"} padding={"0.3rem"} borderRadius={"50px"} backgroundColor={'white'}/>
    </FlexContainer>
}