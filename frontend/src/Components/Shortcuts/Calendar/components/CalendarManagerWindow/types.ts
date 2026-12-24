import type {CalendarEventInsertDTO} from "../../../../../Types/hooks/Interfaces.ts";

export interface CalendarInputs {
    name: string | undefined;
    date: string | undefined

}
export interface CalendarManagerWindowProps {
    handleAddEvent: (payload: CalendarEventInsertDTO) => Promise<boolean>;
    showWindow(state: boolean): void

}