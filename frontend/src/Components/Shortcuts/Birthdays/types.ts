import type {FriendsByBirthday} from "../../../Types/hooks/Interfaces.ts";
import type {NavigateFunction} from "react-router-dom";

export interface BirthdayProps {
    data: FriendsByBirthday[] | undefined;
    reload: (type:string) => void;
    onFocus:()=>void;
    isExpanded?:boolean;
    nav:NavigateFunction;
}