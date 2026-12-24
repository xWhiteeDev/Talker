import type {PinnedPostResponse} from "../../../Types/hooks/Interfaces.ts";
import type  {NavigateFunction} from "react-router-dom";

export interface PinnedPostsProps {
    onFocus?: () => void;
    isExpanded?:boolean;
    data:PinnedPostResponse | undefined;
    handleUnpin(id:number):Promise<number>
    navigate:NavigateFunction
}
export interface PinnedPostsMemberProps {
    pinId:number
    authorName:string;
    authorAvatar:string;
    authorId:number;
    postId:number;
    postContent:string;
    postReactionCount:number;
    postCommentsCount:number;
    postCreatedAt:string;
    userCommented:boolean;
    userReacted:boolean;
    navigate:NavigateFunction
}