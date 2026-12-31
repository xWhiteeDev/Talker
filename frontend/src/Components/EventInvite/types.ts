import type {CalendarEventItem} from "../../Types/hooks/Interfaces.ts";

export interface EventInviteProps {
    eventId:number;
    inviterAvatar:string;
    inviterName:string;
    eventDate:string;
    eventName:string;
    eventParticipants:number;
    handleRejectInvite(eventId:number):Promise<boolean>;
    handleAcceptInvite(eventId:number):Promise<CalendarEventItem | undefined>
}