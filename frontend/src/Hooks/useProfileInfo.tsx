import {useQuery} from "@tanstack/react-query";
import {useAPI} from "./useAPI";
import {profileQueries} from "../Queries/profileQueries";
import type {ProfileInfoData} from "../Types/queries/queries";

export default function useProfileInfo(profileId: number) {
    const {request} = useAPI();
    const requestFreshInfo = async () => {
        const result = await request<ProfileInfoData>('/api/profile/info', 'GET', {query: {profileId}});
        if (!result.success || !result.data) {
            throw new Error('Failed to get fresh info!');
        }
        return result.data;
    };
    return useQuery(profileQueries.queryProfileInfo(profileId, requestFreshInfo));
}