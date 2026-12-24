import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useAPI} from "./useAPI.tsx";
import type { CalendarEvents} from "../Types/components/Shortcuts";
import type {CalendarEventItem, EventParticipant} from "../Types/hooks/Interfaces.ts";


export function useEventInvites() {
    const {request} = useAPI();
    const queryClient = useQueryClient()
    const eventInvites = useQuery({
        queryKey:['event_invites'],
        queryFn:async()=> {
            const result = await request<EventParticipant[]>('/api/eventParticipants', 'GET')
            if (!result || !result.success || !result.data) throw new Error('Failed get invites')
            return result.data
        },
        refetchOnWindowFocus:false,
        retry:1
    })
    const acceptInvite = useMutation({
        mutationKey:['events'],
        mutationFn: async (event_id:number)=>{
            const result = await request<CalendarEventItem>('/api/eventParticipants/accept', 'PATCH', {data:{event_id}});
            if (!result || !result.success || !result.data) throw  new Error('Failed to accept event invite');
            return result.data
        },
        onSuccess:async(updated)=>{
            queryClient.setQueryData(['events'], (old:CalendarEvents) => {
                const newFriendsEvents = old.friends_events != null ? [updated,...old.friends_events] : [updated]
                const unified:CalendarEvents = {friends_events:newFriendsEvents, user_events:old.user_events}
                return unified
            })
            await queryClient.invalidateQueries({queryKey:['event_invites']})
        }
    })
    const deleteInvite = useMutation({
        mutationKey:['events'],
        mutationFn: async (event_id:number)=>{
            const result = await request<number>('/api/eventParticipants/reject', 'DELETE', {data:{event_id}}); //Returns id of deleted event
            if (!result || !result.success || !result.data) throw  new Error('Failed to accept event invite');
            return result.data
        },
        onSuccess:async()=>{
          await queryClient.invalidateQueries({queryKey:['event_invites']})
        }
    })
    return {eventInvites,acceptInvite,deleteInvite}
}