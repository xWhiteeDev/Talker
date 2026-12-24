export interface PostData {
    id: number;
    created_at: string;
    author_id: number;
    text: string;
    topic: string;
    avatar:string;
    visible_for: TPostVisibility;
    pinned_place?: string;
    reaction_count: number;
    comments_count: number;
    user_reaction: boolean;
    user_comment: boolean;
    user_saved: number;
    user_pin:boolean
    full_name: string;
    photo?: string;
    video?: string;
    file?: string;
    gif?: string;
    tagged_users?: string;
    related_user_id?: number;
    related_user_full_name?: string;
    client_avatar:string;
}


export type TPostVisibility = 'public' | 'friends' | 'private';

export interface PostsPage {
    posts: PostData[];
    next_cursor?: number;
}
