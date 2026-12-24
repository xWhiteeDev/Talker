import type {FavoriteProfileResponse} from "../../../Types/hooks/Interfaces.ts";
import type  {NavigateFunction} from "react-router-dom";

export interface FavoriteProfileProps {
    onFocus?:()=>void;
    isExpanded?:boolean;
    data:FavoriteProfileResponse[] | undefined;
    navigate:NavigateFunction;
    handleUnpin(id:number):Promise<number>
}
