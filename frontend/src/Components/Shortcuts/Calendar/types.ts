import type {CalendarEventsResponse} from "../../../Types/components/Shortcuts";
import type {CalendarEventInsertDTO} from "../../../Types/hooks/Interfaces.ts";

export interface CalendarInfo {
    onFocus?: () => void;
    isExpanded?: boolean;
    events: CalendarEventsResponse | undefined;
    handleAddEvent: (payload: CalendarEventInsertDTO) => Promise<boolean>
}
