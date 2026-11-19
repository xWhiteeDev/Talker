import {useQuery} from "@tanstack/react-query";
import {profileQueries} from "../Queries/profileQueries";
import {useAPI} from "./useAPI";
import type {ProfileFriendsData} from "../Types/queries/queries";

export default function useProfileFriends(profileId: number) {
    const {request} = useAPI();
    const requestFreshFriends = async () => {
        const result = await request<ProfileFriendsData[]>('/api/profile/friends', 'GET', {query: {profileId}});
        if (!result.success || !result.data) {
            throw new Error('Failed to get fresh friends!');
        }
        return result.data;
    };
    return useQuery(profileQueries.queryProfileFriends(profileId, requestFreshFriends));
}