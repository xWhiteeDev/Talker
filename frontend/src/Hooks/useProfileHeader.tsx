import {useQuery} from "@tanstack/react-query";
import {profileQueries} from "../Queries/profileQueries";
import {useAPI} from "./useAPI";
import type {ProfileHeaderData} from "../Types/queries/queries";

export default function useProfileHeader(profileId: number) {
    const {request} = useAPI();
    const requestFreshHeader = async () => {
        const result = await request<ProfileHeaderData>('/api/profile/header', 'GET', {query: {profileId}});
        if (!result.success || !result.data) {
            throw new Error('Failed to get fresh header!');
        }
        return result.data;
    };
    return useQuery(profileQueries.queryProfileHeader(profileId, requestFreshHeader));
}