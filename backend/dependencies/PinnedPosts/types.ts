import type {RowDataPacket} from "mysql2";


export interface PinnedPost {
    id:number;
    user_id:number;
    post_id:number;
}
export interface PinnedPostDTO extends  Omit<PinnedPost, 'id'> {}

export interface PinnedPostResponse {
    pinned_id:number
    author_id:number;
    author_name:string;
    author_avatar:string;
    post_id:number;
    post_content:string;
    post_reaction_count:number;
    post_comments_count:number;
    post_created_at:string;
    is_user_reacted:string;
    is_user_commented:string;
}
export interface PinnedPostResponseRow  extends  PinnedPostResponse, RowDataPacket {}


export interface IPinnedPostsRepository {
    findById(userId:number,pinId:number):Promise<PinnedPostResponse | undefined>;
    findByUserId(userId:number):Promise<PinnedPostResponse | undefined>;
    insert(dto:PinnedPostDTO):Promise<number | undefined>;
    isRowExist(pinId:number):Promise<boolean>;
    delete(userId:number,pinId:number): Promise<number | undefined>;
    isRowAlignedToUser(userId:number,pinId:number):Promise<number | undefined>
}
export interface IPinnedPostsService extends Pick<IPinnedPostsRepository, 'findById' | 'findByUserId' >{
    insert(dto:PinnedPostDTO):Promise<PinnedPostResponse | undefined>;
    delete(userId:number,pinnedId:number): Promise<number | undefined>
    isRowAlignedToUser(userId:number,pinId:number):Promise<number | undefined>
}