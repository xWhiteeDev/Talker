import type {PostData, PostsPage} from "../Types/components/PostData";
import {useAPI} from "./useAPI";
import {useQuery, useQueryClient, type InfiniteData} from "@tanstack/react-query";

export function usePost(id: number) {
  const {request} = useAPI();
  const queryClient = useQueryClient();
  return useQuery<PostData>({
    queryKey: ['posts', id],
    queryFn: async ({signal}) => {
      const result = await request<PostData>(`/api/posts/${id}`, 'GET', {signal: signal});
      if (!result.success || !result.data) throw new Error('Failed to load post');
      return result.data;
    },
    placeholderData: () => queryClient.getQueryData<InfiniteData<PostsPage>>(['posts'])?.pages.flatMap((page) => page.posts).find((post) => post.id === id), 
    enabled: !Number.isNaN(id),
    refetchOnWindowFocus:false,
    retry:1
  });
}