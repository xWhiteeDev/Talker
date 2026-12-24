import type { CalendarEvents} from "../../../Types/components/Shortcuts";
import type {CalendarEventItem} from "../../../Types/hooks/Interfaces.ts";

export const getEventsByDay = (day:number,events:CalendarEvents | undefined):CalendarEventItem[] | null => {
    if (!events) return null
    const friendEvents = events.friends_events;
    const userEvents = events.user_events;
    const unifiedEvents:CalendarEventItem[] = [...friendEvents ?? [],...userEvents ?? []]
    const result = unifiedEvents.filter(p => p.day_of_month === day)
    return result.length > 0 ? result : null
}