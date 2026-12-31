import type {CalendarEventItem} from "../../../../../Types/hooks/Interfaces.ts";

export interface CalendarBlockProps {
    num: number;
    name: string;
    events:CalendarEventItem[] | null;
    isToday:boolean;
    isPast:boolean
}
