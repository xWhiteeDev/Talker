import {useQuery} from "@tanstack/react-query";
import type {SuggestedUsersResponse} from "../Types/hooks/Interfaces.ts";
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
        retry:0,
        refetchOnWindowFocus:false,
        staleTime:'static'
    })
    return {suggestedUsers}
}