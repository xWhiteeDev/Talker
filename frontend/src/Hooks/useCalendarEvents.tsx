import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useAPI} from "./useAPI.tsx";
import type { CalendarEventInsertDTO, CalendarEventItem} from "../Types/hooks/Interfaces.ts";
import type { CalendarEvents} from "../Types/components/Shortcuts";

export default function useCalendarEvents() {
    const {request} = useAPI();
    const queryClient = useQueryClient()
    const addEvent = useMutation({
        mutationKey:['events'],
        mutationFn:async (payload: CalendarEventInsertDTO) => {
            const result = await request<CalendarEventItem>('/api/calendarEvents', 'POST', {data:payload})
            if (!result || !result.success || !result.data) throw new Error('Failed to add event')
            return result.data
        },
        onSuccess:async() => {
           await queryClient.invalidateQueries({queryKey:['events']})
        }
    })
    const events = useQuery({
        queryKey:['events'],
        queryFn:async () => {
            const result = await request<CalendarEvents>('/api/calendarEvents', 'GET');
            if (!result || !result.success || !result.data) throw new Error('Failed get events')
            return result.data
        },
        refetchOnWindowFocus:false,
        retry:1
    })

    const deleteEvent = useMutation({
        mutationKey:['events'],
        mutationFn: async (id:number) => {
            const result = await request<boolean>(`/api/calendarEvents/${id}`, 'DELETE');
            if (!result || !result.success || !result.data) throw new Error('Failed delete events') //TODO: ADD BUTTON TO DELETE EVENT
            return result.data
        },
        onSuccess:async ()=> {
            await queryClient.invalidateQueries({queryKey:['events']})
        }
    })
    return {addEvent,deleteEvent,events}
}