import type {CalendarEventItem} from "../../../../../Types/components/Shortcuts";

export interface CalendarBlockProps {
    num: number;
    name: string;
    events:CalendarEventItem[] | null;
    isToday:boolean;
    isPast:boolean
}
