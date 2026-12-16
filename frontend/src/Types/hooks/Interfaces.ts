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
  full_name:string
}