import {useAPI} from "./useAPI.tsx";
import {type InfiniteData, useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {
    FavoriteProfileResponse,
    FriendsByBirthday,
    PendingRelation,
    PinnedPostResponse
} from "../Types/hooks/Interfaces.ts";
import type { PostsPage} from "../Types/components/PostData.ts";



interface ShortcutsPayload {
    birthdays: FriendsByBirthday[];
    requests: PendingRelation[];

}

export const useShortcuts = () => {
    const {request} = useAPI();
    const queryClient = useQueryClient()
    const shortcuts = useQuery({
        queryKey:['shortcuts'],
        queryFn: async() => {
            const shortcutsResult = await request<ShortcutsPayload>('/api/shortcuts/fresh', 'GET')
            const shortcutsData = shortcutsResult.data
            if (!shortcutsResult.success || !shortcutsData) throw new Error('Failed to get shortcuts.')
            return shortcutsData
        },
        retry:1,
        refetchOnWindowFocus:false,
    })
    const favoriteProfiles = useQuery({
        queryKey:['favorite_profiles'],
        queryFn: async () => {
            const favoriteProfileResult = await request<FavoriteProfileResponse[]>('/api/shortcuts/favoriteProfile','GET');
            const favoriteProfileData = favoriteProfileResult.data;
            if (!favoriteProfileResult || !favoriteProfileData || !favoriteProfileResult.success) throw new Error('Failed to get favorite profile.');
            return favoriteProfileData
        },
        retry:1,
        refetchOnWindowFocus:false,

    })

    const pinnedPost = useQuery({
        queryKey:['pinned_post'],
        queryFn: async () =>{
            const pinnedPostResult = await request<PinnedPostResponse>('/api/shortcuts/pinnedPost','GET');
            const pinnedPostData = pinnedPostResult.data;
            if (!pinnedPostResult || !pinnedPostData || !pinnedPostResult.success) throw new Error('Failed to get pinned post.');
            return pinnedPostData
        },
        retry:1,
        refetchOnWindowFocus:false
    })
    const removeFromFavorites = useMutation({
        mutationKey:['favorite_profiles_mutation'],
        mutationFn:async(favorite_user_id:number) => {
            const result = await request<number>('/api/profile/favoriteProfile/:favorite_user_id', 'DELETE', {query:{favorite_user_id:favorite_user_id}});
            if (!result || !result.success || !result.data) throw  new Error('Failed remove from favorites profiles')
            return result.data
        },
        onSuccess:async () => {
            await queryClient.invalidateQueries({queryKey:['favorite_profiles']})
        }

    })
    const unpinPost = useMutation({
        mutationKey:['unpin_post_mutation'],
        mutationFn:async(pin_id:number) => {
            const result = await request<number>(`/api/posts/unpin/${pin_id}`, 'DELETE');
            if (!result || !result.success || !result.data) throw  new Error('Failed remove from pinned posts ')
            return result.data
        },
        onSuccess:async (postId:number) => {
            queryClient.setQueryData(['pinned_post'], ()=> {
                return null
            })
            queryClient.setQueryData(['posts'], (old:InfiniteData<PostsPage>) => {
                if (!old) return  old

                const newDocument:InfiniteData<PostsPage> = {
                   ...old,
                   pages: old.pages.map(singlePage => ({...singlePage, posts:singlePage.posts.map(singlePost=> {
                        if (singlePost.id === postId) {
                            return {
                                ...singlePost,
                                user_pin:false
                            }
                        }
                        return singlePost
                   })}))
               }
               return newDocument
            })
        }

    })

    return {shortcuts,favoriteProfiles, removeFromFavorites,pinnedPost,unpinPost}

}