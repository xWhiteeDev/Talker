import type {PostData} from "../components/PostData";
import type {TRelation} from "../Unions";

export interface ProfileHeaderData {
    full_name: string;
    username: string;
    avatar:string;
    profile_background:string
    description?: string;
    role?: string;
}

export interface ProfileInfoData {
    living_place?: string;
    gender?: string;
    birthday?: string;
    created_at?: string;
    isClientProfile: boolean;
    relation: ProfileRelation;
}

export interface ProfileFriendsData {
    full_name: string;
    id: number;
    other_user_id:number
}

export interface ProfileFriendShape {
    full_name: string;
    id: number;
}

export interface ProfileData {
    full_name: string,
    birth_date: string,
    created_at: string,
    description: 'string',
    content: PostData[] | null,
    friends: ProfileFriendShape[] | null;
    isYourProfile: boolean;
    living_place: string | null;
    gender: string;
    relation: ProfileRelation | null;
}
export interface ProfileRelation {
    created_at:string | null;
    friend_id:number;
    id:number;
    status:TRelation;
    user_id:number;
}