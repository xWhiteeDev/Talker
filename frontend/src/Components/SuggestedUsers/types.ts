import type {SuggestedUsersResponse} from "../../Types/hooks/Interfaces.ts";
import type {NavigateFunction} from "react-router-dom";

export interface SuggestedUserProps {
    suggestedUserFullName:string;
    suggestedUserAvatar:string;
    suggestedUserUsername:string;
    suggestedUserId:number;
    suggestedUserMutualFriendsCount:number;
    navigate:NavigateFunction;
    handleSendInvite:(id:number)=>void

}
export interface SuggestedUsersProps {
    data:SuggestedUsersResponse[] | undefined;
    navigate:NavigateFunction;

}