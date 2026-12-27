import {useQuery} from "@tanstack/react-query";
import type {ActiveFriendsResponse, SuggestedUsersResponse} from "../Types/hooks/Interfaces.ts";
import {useAPI} from "./useAPI.tsx";


export const useSide = () => {
    const {request} = useAPI()
    const suggestedUsers = useQuery({
        queryKey:['suggested_users'],
        queryFn: async () => {
            const favoriteProfileResult = await request<SuggestedUsersResponse[]>('/api/suggestedUsers','GET');
            const favoriteProfileData = favoriteProfileResult.data;
            if (!favoriteProfileResult || !favoriteProfileData || !favoriteProfileResult.success) throw new Error('Failed to get favorite profile.');
            return favoriteProfileData
        },
        retry:1,
        refetchOnWindowFocus:false,
        staleTime:'static'
    })
    const activeFriends = useQuery({
        queryKey:['active_friends'],
        queryFn: async () => {
            const activeFriendsResult = await request<ActiveFriendsResponse[]>('/api/activeFriends', 'GET');
            const activeFriendsData = activeFriendsResult.data;
            if (!activeFriendsResult || !activeFriendsResult.success || !activeFriendsData) throw new Error('Failed to get active friends!');
            return activeFriendsData
        },
        retry:1,
        refetchOnWindowFocus:true,
        staleTime:'static'
    })
    return {suggestedUsers,activeFriends}
}