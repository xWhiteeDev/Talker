import type {IconName} from "../../../../Components/Icon";

export interface ButtonListMember {
    id:number;
    icon:IconName;
    cb:()=>void
}