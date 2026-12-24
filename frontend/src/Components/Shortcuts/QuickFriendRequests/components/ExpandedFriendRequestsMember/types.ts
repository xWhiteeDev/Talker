export interface ExpandedFriendRequestsMemberProps {
    fullName:string;
    avatar:string;
    id:number;
    onFocus:()=>void;
    onAccept:(id:number)=>Promise<boolean>
    onDecline:(id:number)=>Promise<boolean>
}
