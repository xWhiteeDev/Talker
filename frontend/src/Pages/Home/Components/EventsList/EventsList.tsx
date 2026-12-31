import {useEventInvites} from "../../../../Hooks/useEventInvites.tsx";
import FlexContainer from "../../../../Components/FlexContainer/FlexContainer.tsx";
import {EventInvite} from "../../../../Components/EventInvite/EventInvite.tsx";
import {Icon} from "../../../../Components/Icon/Icon.tsx";
import CustomText from "../../../../Components/CustomText/CustomText.tsx";

export function EventsList() {
    const invites = useEventInvites()
    const handleAcceptEventInvite = async(eventId:number) => {
        try {
           const result = await invites.acceptInvite.mutateAsync(eventId);
           return result
        } catch (e) {
            console.error('Failed to accept event invite');
            console.error(e);
            return
        }
    }
    const handleRejectEventInvite = async(id:number) => {
        try {
            const result = await invites.deleteInvite.mutateAsync(id);
            return !!result
        } catch (e) {
            console.error('Failed to accept event invite');
            console.error(e);
            return false
        }
    }
    return (
        <FlexContainer direction={'column'} width={'98%'} height={'98%'}>
            {
                invites.eventInvites.data && invites.eventInvites.data.length > 0 &&  invites.eventInvites.data?.map(ev=> <EventInvite handleRejectInvite={handleRejectEventInvite} handleAcceptInvite={handleAcceptEventInvite}  eventId={ev.event_id} inviterAvatar={ev.inviter_avatar} inviterName={ev.inviter_name} eventDate={ev.start_date} eventName={ev.event_name} eventParticipants={0}/>)
            }
            {
                (!invites.eventInvites.data || invites.eventInvites.data.length === 0 ) && <FlexContainer justifyContent={'flex-start'} alignItems={'center'} direction={'column'} width={'100%'} height={'100%'}>
                    <Icon name={'events'} width={'45'} height={'45'}/>
                    <CustomText text={"No event invites detected"} fontWeight={'600'} fontSize={'1.2rem'}/>
                </FlexContainer>
            }
        </FlexContainer>
    )
}