import type {EventInviteProps} from "./types.ts";
import FlexContainer from "../FlexContainer/FlexContainer.tsx";
import UserAvatar from "../User/UserAvatar/UserAvatar.tsx";
import CustomText from "../CustomText/CustomText.tsx";
import Button from "../Button/Button.tsx";
import Window from "../Window/Window.tsx";

export function EventInvite(props:EventInviteProps) {
    return (
        <Window icon={'clock'} padding={'0.5rem'} description={'Pending event'} barColor={'#e4904c'} flexDirection={'column'} borderRadius={'10px'} width={'100%'} height={'12.5vh'}  withShadow={true} backgroundColor={'rgb(237 237 237 / 0.93)'} boxShadow={'1px 2px 3px 1px rgb(0 0 0 / 0.3)'}>
            <FlexContainer borderBottom={'1px solid #00000020'} direction={'row'} gap={'0.2rem'} alignItems={'center'} width={'100%'} height={'50%'} >
                <UserAvatar  margin={'0.1rem'} height={'2.9rem'} aspectRatio={'1/1'} borderRadius={'10px'} avatarUrl={props.inviterAvatar}/>
                <FlexContainer direction={'column'} gap={'0.2rem'}>
                    <CustomText text={props.inviterName} fontWeight={'600'} fontSize={'0.7rem'}/>
                    <CustomText text={`Starts on: ${props.eventDate}`} fontWeight={'600'} fontSize={'0.8rem'}/>
                    <CustomText text={`Participants: ${props.eventParticipants}`} fontWeight={'600'} fontSize={'0.8rem'}/>
                </FlexContainer>
            </FlexContainer>
            <CustomText text={props.eventName} fontWeight={'600'}/>
            <FlexContainer gap={'0.5rem'} height={'20%'}>
                <Button icon={'accept'} onClick={async()=> {
                    await props.handleAcceptInvite(props.eventId)
                }} fontSize={'10px'} gap={'0.1rem'} iconHeight={'1.1rem'}  itemsAlignPosition={'center'} fontWeight={'600'} text={'Accept invite'} backgroundColor={'#76af75'} withoutShadow={true}/>
                <Button icon={'deny'} onClick={async()=> {
                    await props.handleRejectInvite(props.eventId)
                }} fontSize={'10px'} gap={'0.1rem'} iconHeight={'1.2rem'} itemsAlignPosition={'center'} fontWeight={'600'} text={'Reject invite'} backgroundColor={'rgb(223 104 104 / 0.75)'} withoutShadow={true}/>
            </FlexContainer>

        </Window>
    )
}