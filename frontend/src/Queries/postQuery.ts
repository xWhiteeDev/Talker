import {queryOptions} from "@tanstack/react-query";
import {loadPost, loadPosts} from "../Loaders/Home/posts";

export const postsQuery = () =>
    queryOptions({
        queryKey: ['posts'],
        queryFn: () => loadPosts(),
        staleTime: 30_000,
    });

export const postQuery = (postId: number) =>
    queryOptions({
        queryKey: ['posts', postId],
        queryFn: () => loadPost(postId),
        staleTime: 60_000,
    });