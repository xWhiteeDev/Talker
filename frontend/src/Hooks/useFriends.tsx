import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useAPI} from "./useAPI";
import type {ProfileRelation} from "../Types/queries/queries";

export default function useFriends() {
    const {request} = useAPI();
    const queryClient = useQueryClient();
    const sendInvite = useMutation({
        mutationFn: async (profileId: number) => {
            const result = await request<ProfileRelation>('/api/friends', 'POST', {data: {profileId}});
            if (!result.success || !result.data) {
                throw new Error('Failed to send an request!');
            }
            return result.data;
        },
        onSuccess: (updated, profileId) => {
            queryClient.invalidateQueries({queryKey: ['profile', profileId, 'info']});
            queryClient.invalidateQueries({queryKey: ['profile', profileId, 'friends']});

        }
    });
    const deleteInvite = useMutation({
        mutationFn: async (profileId: number) => {
            const result = await request<ProfileRelation>('/api/friends', 'DELETE', {data: {profileId}});
            if (!result.success || !result.data) {
                throw new Error('Failed to delete an request!');
            }
            return result.data;
        }, retry: 2,
        onSuccess: (updated, profileId) => {
            queryClient.invalidateQueries({queryKey: ['profile', profileId, 'info']});
            queryClient.invalidateQueries({queryKey: ['profile', profileId, 'friends']});
        }
    });
    const acceptInvite = useMutation({
        mutationFn: async (profileId: number) => {
            const result = await request<ProfileRelation>('/api/friends', 'PATCH', {data: {profileId}});
            if (!result.success || !result.data) {
                throw new Error('Failed to accept an request!');
            }
            return result.data;
        },
        retry: 2,
        onSuccess: (updated, profileId) => {
            queryClient.invalidateQueries({queryKey: ['profile', profileId, 'info']});
            queryClient.invalidateQueries({queryKey: ['profile', profileId, 'friends']});
        }
    });
    return {sendInvite, deleteInvite, acceptInvite};
}
