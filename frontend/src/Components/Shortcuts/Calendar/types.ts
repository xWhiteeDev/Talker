import type {CalendarEventInsertDTO} from "../../../Types/hooks/Interfaces.ts";
import type {CalendarEvents} from "../../../Types/components/Shortcuts";

export interface CalendarInfo {
    onFocus?: () => void;
    isExpanded?: boolean;
    events: CalendarEvents | undefined;
    handleAddEvent: (payload: CalendarEventInsertDTO) => Promise<boolean>
}
