export interface ModifiedReactionState {
  is_reacting: boolean;
  reaction_count: number;
}
export interface ServerComment {
  post_id: number;
  id: number;
  user_id: number;
  parent_id: number | null;
  content: string;
  created_at: string;
  full_name: string;
  author_avatar:string;
  client_avatar:string;
  is_user_reacted: number | null;
  is_user_commented: number | null;
  sub_comments_count: number;
  sub_reactions_count: number;
}
export interface CommentsPage {
  comments: ServerComment[];
  next_cursor: number | null;
}
export interface ServerCommentResponse {
  comment: ServerComment;
  actualState: ShortCommentInfo;
}
export interface ShortCommentInfo {
  comments: number;
  is_user_interacted: number;
}

export interface FriendsByBirthday {
  user_id:number;
  birth_date:string;
  full_name:string
}
export interface PendingRelation {
  id:number;
  created_at:string;
  full_name:string;
  avatar:string;
}

export interface CalendarEventInsertDTO {
  name:string;
  date:string;
}
export interface CalendarEventItem {
  event_id:number;
  event_name:string;
  creator_name:string;
  creator_id:number;
  creator_avatar:string;
  day_of_month:number;
}

export interface EventParticipant {
  inviter_avatar:string;
  inviter_name:string;
  inviter_id:number;
  event_name:string;
  start_date:string;
  event_id:number
}

export interface FavoriteProfileResponse {
  favorite_user_id:number;
  favorite_user_full_name:string;
  favorite_user_avatar:string;

}

export interface PinnedPostResponse {
  pinned_id: number;
  author_id: number;
  author_name: string;
  author_avatar: string;
  post_id: number;
  post_reaction_count: number;
  post_comments_count: number;
  post_created_at:string;
  post_content:string;
  is_user_reacted:boolean;
  is_user_commented:boolean
}
export interface SuggestedUsersResponse {
  mutual_friend_id:number;
  mutual_friend_full_name:string;
  mutual_friend_avatar:string;
  mutual_friend_username:string;
  mutual_friends_count:number
}

export interface ActiveFriendsResponse {
  active_friend_id:number;
  active_friend_full_name:string;
  active_friend_username:string;
  active_friend_avatar:string;
}