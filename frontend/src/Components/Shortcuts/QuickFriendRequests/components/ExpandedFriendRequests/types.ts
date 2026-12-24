import type {NavigateFunction} from "react-router-dom";
import type {PendingRelation} from "../../../../../Types/hooks/Interfaces.ts";

export interface  ExpandedFriendRequestsProps {
    data:PendingRelation[] | undefined;
    nav:NavigateFunction;
    onAccept:(id:number)=>Promise<boolean>
    onDecline:(id:number)=>Promise<boolean>
}