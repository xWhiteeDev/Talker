import type {NavigateFunction} from "react-router-dom";
import type {PendingRelation} from "../../../Types/hooks/Interfaces.ts";

export interface FriendRequestsProps {
    data: PendingRelation[] | undefined;
    isExpanded?:boolean;
    onFocus:()=>void;
    nav:NavigateFunction;
    onAccept:(id:number)=>Promise<boolean>
    onDecline:(id:number)=>Promise<boolean>
}