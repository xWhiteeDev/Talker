import {useAPI} from './useAPI';
import type {PostData, PostsPage} from '../Types/components/PostData';
import {useMutation, useQueryClient, type InfiniteData, type QueryFunctionContext} from '@tanstack/react-query';

export interface PostInsertDTO {
  text: string;
  topic?: string;
  visible_for: string;
}

export function usePosts() {
  const {request} = useAPI();
  const queryClient = useQueryClient();
  const load = async (param: QueryFunctionContext) => {
    console.log(param.pageParam);
    const result = await request<PostsPage>(`/api/posts/`, 'GET', {query: {cursor: param.pageParam}});
    if (!result.success || !result.data) throw new Error('Failed to load posts');
    return result.data;

  };
  const add = useMutation({
    mutationFn: async (payload: PostInsertDTO) => {
      if (!payload.text) {
        throw new Error('Content not provided');
      }
      const result = await request<PostData>('/api/posts/', 'POST', {data: payload});
      if (!result.success || !result.data) throw new Error('Failed to create post');
      return result.data;
    },
    onSuccess: (updated: PostData) => {
      queryClient.setQueryData(['posts'], (old: InfiniteData<PostsPage>) => {
        if (!old) {
          return old;
        };
        return {
          ...old, pages: old.pages.map((page, index) =>
            index === 0 ? {...page, posts: [updated, ...page.posts]} : page,
          ),
        };
      });
    }
  });

  return {add, load};
}
