import {useQuery} from "@tanstack/react-query";
import {profileQueries} from "../Queries/profileQueries";
import type {PostData} from "../Types/components/PostData";
import {useAPI} from "./useAPI";

export default function useProfilePosts(profileId: number) {
    const {request} = useAPI();
    const requestFreshPost = async () => {

        const result = await request<PostData[]>('/api/profile/posts', 'GET', {query: {profileId}});
        if (!result.success || !result.data) {
            throw new Error('Failed to get fresh posts for that profile');
        }
        return result.data;
    };
    return useQuery(profileQueries.queryProfilePosts(profileId, requestFreshPost));
}