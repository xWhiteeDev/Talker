import type {FriendsByBirthday} from "../../../../../Types/hooks/Interfaces.ts";
import type {NavigateFunction} from "react-router-dom";

export interface  ExpandedBirthdayContentProps {
    data: FriendsByBirthday[] | undefined;
    nav:NavigateFunction
}