import FlexContainer from "../FlexContainer/FlexContainer.tsx";
import UserAvatar from "../User/UserAvatar/UserAvatar.tsx";
import CustomText from "../CustomText/CustomText.tsx";
import Button from "../Button/Button.tsx";
import type {ActiveFriendProps} from "./types.ts";

export function ActiveFriend(props:ActiveFriendProps) {
    return <FlexContainer padding={'0.1rem'} shrink={0}  position={'relative'} width={'100%'} gap={'0.2rem'} alignItems={'center'} backgroundColor={'#efeeee'} height={'4vh'} borderRadius={'10px'} direction={'row'}>
        <UserAvatar  avatarUrl={props.avatar} borderRadius={'10px'}  height={'3vh'} aspectRatio={'1/1'} />
        <FlexContainer width={'auto'} maxWidth={'60%'}   height={'70%'}  direction={'column'}>
            <CustomText textOverflow={'ellipsis'} whiteSpace={'nowrap'}  text={props.fullName} overflow={'clip'} fontWeight={'600'} bottomBorder={'1px solid #0000022e'}/>
            <CustomText text={`@${props.username}`} fontWeight={'400'} fontSize={'0.8rem'} />
        </FlexContainer>
        <FlexContainer position={'absolute'} right={'0'} gap={'1rem'}  alignItems={'center'} width={'3vw'} height={'100%'} direction={'row'}>
            <div style={{backgroundColor:'#1bd81e', boxShadow:'0px 0px 4px green',aspectRatio:'1/1', height:'0.5vh',borderRadius:'10px'}}></div>
            <Button backgroundColor={'rgb(0 0 0 / 0)'} icon={'messages'} disabled={true} withoutShadow />
        </FlexContainer>
    </FlexContainer>
}