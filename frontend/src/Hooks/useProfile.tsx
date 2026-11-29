import { useQuery} from "@tanstack/react-query";
import {profileQueries} from "../Queries/profileQueries";
import {useAPI} from "./useAPI";
import type {ProfileFriendsData, ProfileHeaderData, ProfileInfoData} from "../Types/queries/queries";

export default function useProfile(profileId: number) {
    const {request} = useAPI();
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
    const friends = useQuery(profileQueries.queryProfileFriends(profileId, fetchFreshFriends));
    const header = useQuery(profileQueries.queryProfileHeader(profileId, fetchFreshHeader));
    const info = useQuery(profileQueries.queryProfileInfo(profileId, fetchFreshInfo));
   
    return {friends, header, info};

}