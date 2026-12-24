import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {profileQueries} from "../Queries/profileQueries";
import {useAPI} from "./useAPI";
import type {ProfileFriendsData, ProfileHeaderData, ProfileInfoData} from "../Types/queries/queries";
import type {FavoriteProfileResponse} from "../Types/hooks/Interfaces.ts";

export default function useProfile(profileId: number) {
    const {request} = useAPI();
    const queryClient = useQueryClient()
    const fetchFreshFriends = async () => {
        const result = await request<ProfileFriendsData[]>('/api/profile/friends', 'GET', {query: {profileId}});
        if (!result.success || !result.data) {
            throw new Error('Failed to get friends!');
        }
        return result.data;
    };
    const fetchFreshHeader = async () => {
        const result = await request<ProfileHeaderData>('/api/profile/header', 'GET', {query: {profileId}});
        if (!result.success || !result.data) {
            throw new Error('Failed to get friends!');
        }
        return result.data;
    };
    const fetchFreshInfo = async () => {
        const result = await request<ProfileInfoData>('/api/profile/info', 'GET', {query: {profileId}});
        if (!result.success || !result.data) {
            throw new Error('Failed to get friends!');
        }
        return result.data;
    };
    const addToFavorites = useMutation({
        mutationKey:['favorite_profiles_mutation'],
        mutationFn:async(favorite_user_id:number) => {
            const result = await request<FavoriteProfileResponse>('/api/profile/favoriteProfile', 'POST', {data:{favorite_user_id}});
            if (!result || !result.success || !result.data) throw  new Error('Failed add to favorites profiles')
            return result.data
        },
        onSuccess:async (updated:FavoriteProfileResponse) => {
            await queryClient.setQueryData(['favorite_profiles'], (old:FavoriteProfileResponse[])=> {
                if (!old) {
                    return [updated]
                }
                return [updated,...old]
            })
        }
    })

    const friends = useQuery(profileQueries.queryProfileFriends(profileId, fetchFreshFriends));
    const header = useQuery(profileQueries.queryProfileHeader(profileId, fetchFreshHeader));
    const info = useQuery(profileQueries.queryProfileInfo(profileId, fetchFreshInfo));
   
    return {friends, header, info,addToFavorites};

}