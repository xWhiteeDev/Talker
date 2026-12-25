import type {SuggestedUsersResponse} from "../../Types/hooks/Interfaces.ts";

export interface SuggestedUserProps {
    suggestedUserFullName:string;
    suggestedUserAvatar:string;
    suggestedUserUsername:string;
    suggestedUserId:number;
    suggestedUserMutualFriendsCount:number;

}
export interface SuggestedUsersProps {
    data:SuggestedUsersResponse[] | undefined
}