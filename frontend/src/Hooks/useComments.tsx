import {useAPI} from "./useAPI";
import {
    type CommentsPage,
    type PinnedPostResponse,
    type ServerComment,
    type ServerCommentResponse
} from "../Types/hooks/Interfaces";
import {useMutation, useQueryClient, type InfiniteData} from "@tanstack/react-query";
import useIntersectionObserver from "./useIntersectionObserver";
import type {PostData, PostsPage} from "../Types/components/PostData";

export const COMMENTS_PAGE_SIZE = 5;

export interface CommentClientPayloadDTO {
    content: string;
}

export default function useComments(postID: number, sentinel: HTMLDivElement | null = null) {
    const {request} = useAPI();
    const queryClient = useQueryClient();
    const res = useIntersectionObserver<CommentsPage, ServerComment[]>(sentinel, {
        queryKey: ['posts', postID, 'comments'],
        infiniteQueryFn: async ({signal, pageParam}) => {
            const result = await request<CommentsPage>(`/api/comments/${postID}`, 'GET', {signal, query: {last_viewed_comment_id: pageParam as number | null, supply_count: COMMENTS_PAGE_SIZE}});
            if (!result || !result.success || !result.data) {
                throw new Error('Failed to get comments for that post');
            }
            return result.data;
        },
        initialPageParam: null,
        getNextPageParam: (lastPage) => lastPage.next_cursor ?? undefined,
        transformData: (data) => data.pages.flatMap((page) => page.comments),
        staleTime: 240_000, // 4 minutes
        enabled: postID > 0,
    });
    const add = useMutation({
        mutationFn: async (payload: CommentClientPayloadDTO) => {
            const result = await request<ServerCommentResponse>('/api/comments/', 'POST', {data: {content: payload.content, post_id: postID, parent_id: null}});
            if (!result.success || !result.data) {
                throw new Error('Failed to create comment!');
            }

            return result.data;
        },
        onSuccess: (updated: ServerCommentResponse) => {
            const cached = queryClient.getQueryData<InfiniteData<CommentsPage>>(['posts', postID, 'comments']);
            const isAlreadyKnown = (cached?.pages ?? []).some((page) => page.comments.some((el) => el.id === updated.comment.id));
            if (!isAlreadyKnown) {
                const applyNewComment = (post: PostData): PostData => post.id === postID ? {...post, comments_count: updated.actualState.comments, user_comment: Boolean(updated.actualState.is_user_interacted)} : post;
                queryClient.setQueryData(['posts', postID], (old: PostData | undefined) => old && applyNewComment(old));
                queryClient.setQueryData(['posts'], (old: InfiniteData<PostsPage> | undefined) => old && {
                    ...old,
                    pages: old.pages.map((page) => ({...page, posts: page.posts.map(applyNewComment)})),
                });
            }
            queryClient.setQueryData(['posts', postID, 'comments'], (old: InfiniteData<CommentsPage> | undefined) => {
                if (!old) return old;
                return {
                    ...old,
                    pages: old.pages.map((page, index) => {
                        const others = page.comments.filter((el) => el.id !== updated.comment.id);
                        return index === 0 ? {...page, comments: [updated.comment, ...others]} : {...page, comments: others};
                    }),
                };
            });
            queryClient.setQueryData(['pinned_post'], (old:PinnedPostResponse) => {
                if (!old || old.post_id !== postID) return

               return {...old, is_user_commented:Boolean(updated.actualState.is_user_interacted), post_comments_count:updated.actualState.comments}
            })
        }
    });
    return {fetchedComments: res.query, add};
};
