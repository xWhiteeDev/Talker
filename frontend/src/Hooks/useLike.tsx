import {useMutation, useQueryClient, type InfiniteData} from "@tanstack/react-query";
import {useAPI} from "./useAPI";
import type {CommentsPage, ModifiedReactionState, PinnedPostResponse} from "../Types/hooks/Interfaces";
import type {EmitResponse} from "../Types/lib/lib";
import type {PostData, PostsPage} from "../Types/components/PostData";
import {updateObject} from "../Helpers/helper";

export interface ClientCommentPayload {
    postId: number;
    commentId: number;
}

export const useLike = () => {
    const {request} = useAPI();
    const query = useQueryClient();
    const reactPost = useMutation({
        mutationFn: (async (postId: number) => {
            if (!postId) {
                throw new Error('PostID not provided due to change like state.');
            }
            const result: EmitResponse<ModifiedReactionState> = await request('/api/postReactions/', 'POST', {data: {post_id: postId}});
            if (!result.success || !result.data || Object.keys(result.data).length == 0) {
                throw new Error('Failed to change reaction state.');
            }
            return result.data;
        }),
        onSuccess: ((updated: ModifiedReactionState, postId: number) => {
            query.setQueryData(['posts'], (old: InfiniteData<PostsPage>) => {
                if (!old) return old;

                const payload = {
                    ...old,
                    pages: old.pages.map(page => ({
                        ...page,
                        posts: page.posts.map(post => post.id === postId ? {...post, user_reaction: updated.is_reacting, reaction_count: updated.reaction_count} : post)
                    }))
                };
                return payload;
            });
            query.setQueryData(['posts', postId], (old: PostData) => old && updateObject(old, {...old, reaction_count: updated.reaction_count, user_reaction: updated.is_reacting}));
            query.invalidateQueries({queryKey: ['profile']});
            query.setQueryData(['pinned_post'], (pinnedPost:PinnedPostResponse) => {
                if (!pinnedPost) return pinnedPost;
                if (pinnedPost.post_id === postId) {
                    return  {
                        ...pinnedPost,
                        post_reaction_count:updated.reaction_count,
                        is_user_reacted:updated.is_reacting
                    }

                }
            });

        })
    });
    const reactComment = useMutation({
        mutationFn: (async (payload: ClientCommentPayload) => {
            if (payload.commentId === undefined || payload.postId === undefined) {
                throw new Error('ID not provided');
            }
            const result = await request<ModifiedReactionState>('/api/commentReactions/', 'POST', {data: {post_id: payload.postId, comment_id: payload.commentId}});
            if (!result.success || !result.data) {
                throw new Error('Error caught due to change commment reaction.');
            }
            return result.data;
        }),
        onSuccess: (updated: ModifiedReactionState, payload) => {
            query.setQueryData(['posts', payload.postId, 'comments'], (old: InfiniteData<CommentsPage> | undefined) => old && {
                ...old,
                pages: old.pages.map((page) => ({
                    ...page,
                    comments: page.comments.map((el) => el.id === payload.commentId ? {...el, is_user_reacted: updated.is_reacting ? 1 : 0, sub_reactions_count: updated.reaction_count} : el),
                })),
            });
        },
    });
    return {reactPost, reactComment};
};