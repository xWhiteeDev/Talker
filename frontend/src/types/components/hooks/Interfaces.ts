export interface IModifiedReactionState {
  isReacting: boolean;
  reactionCount: number;
}
export interface IServerComment {
    postId: number;
    id: number;
    userId: number;
    parentId: number | null;
    content: string;
    createdAt: string;
    fullName: string;
    isUserReacted: number | null; 
    isUserCommented: number | null; 
    subCommentsCount: number;
    subReactionCount: number;
}