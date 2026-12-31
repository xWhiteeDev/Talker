import {useAPI} from './useAPI';
import type {PostData, PostsPage} from '../Types/components/PostData';
import {useMutation, useQueryClient, type InfiniteData, type QueryFunctionContext} from '@tanstack/react-query';
import type {PinnedPostResponse} from "../Types/hooks/Interfaces.ts";

export interface PostInsertDTO {
  text: string;
  topic?: string;
  visible_for: string;
}

 interface DynamicPageParams {
  next_cursor:number | null;
  profileId:number
}
export function usePosts() {
  const {request} = useAPI();
  const queryClient = useQueryClient();
  const load = async (param: QueryFunctionContext) => {
    const result = await request<PostsPage>(`/api/posts/`, 'GET', {query: {cursor: param.pageParam}});
    if (!result.success || !result.data) throw new Error('Failed to load posts');
    return result.data;

  };
  const loadPersonalDynamically = async (params: QueryFunctionContext) => {
    const pageParams = params.pageParam as DynamicPageParams
    const result = await request<PostsPage>(`/api/profile/posts/dynamic`, 'GET', {query: {next_cursor: pageParams.next_cursor , profileId: pageParams.profileId}});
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
  const addToPersonalProfile = useMutation({
    mutationKey: ['profile', 'posts'],
    mutationFn: async (payload: PostInsertDTO & {profile_id: number;}) => {
      const result = await request<PostData>('/api/posts/', 'POST', {data: payload});
      if (!result.success || !result.data) {
        throw new Error('Failed to create a post');
      }
      return {...result.data, profileId: payload.profile_id};
    },
    onSuccess: async (_created, variables) => {
     await queryClient.invalidateQueries({queryKey: ['posts']});
     await queryClient.invalidateQueries({queryKey: ['profile',variables.profile_id]});

    }
  });
  const addToPinned = useMutation({
    mutationKey:['pinned_post_mutation'],
    mutationFn: async (post_id:number) => {
      const result = await request<PinnedPostResponse>('/api/posts/pin', 'POST', {data:{post_id}});
      if (!result || !result.success || !result.data) throw  new Error('Failed to pin post.');
      return result.data
    },
    onSuccess:async (newPin:PinnedPostResponse) => {
      queryClient.setQueryData(['pinned_post'], () => newPin);
      queryClient.setQueryData(['posts'], (old:InfiniteData<PostsPage>) => {
        if (!old) return  old
        const newDocument:InfiniteData<PostsPage> = {
            ...old,
            pages: old.pages.map(singlePage=> ({...singlePage,posts:singlePage.posts.map(singlePost=> {
              if (singlePost.user_pin) {
                return  {...singlePost, user_pin:false}
              }
              if (singlePost.id === newPin.post_id) {
                return {...singlePost, user_pin:true}
              }
              return  singlePost
            })}))
        }
        return newDocument
      });

    },
    retry:1
  })
  return {add, load, addToPersonalProfile, loadPersonalDynamically,addToPinned};
}
