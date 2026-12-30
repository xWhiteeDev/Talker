import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useAPI} from "./useAPI";
import type {ProfileRelation} from "../Types/queries/queries";
import type {SuggestedUsersResponse} from "../Types/hooks/Interfaces.ts";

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
        onSuccess: async (_updated, profileId) => {
            await queryClient.invalidateQueries({queryKey: ['profile', profileId, 'info']});
            await  queryClient.invalidateQueries({queryKey: ['profile', profileId, 'friends']});
            await  queryClient.setQueryData(['suggested_users'], (old:SuggestedUsersResponse[])=> {
                if (!old) {
                    return old
                }
                return old.filter(e => e.mutual_friend_id !== profileId)
            });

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
        onSuccess: async(_updated, profileId) => {
            await queryClient.invalidateQueries({queryKey: ['profile', profileId, 'info']});
            await queryClient.invalidateQueries({queryKey: ['profile', profileId, 'friends']});
            await queryClient.invalidateQueries({queryKey: ['event_invites']});
            await queryClient.invalidateQueries({queryKey: ['shortcuts']});
            await queryClient.invalidateQueries({queryKey: ['events']});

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
        onSuccess: async (_updated, profileId) => {
            await queryClient.invalidateQueries({queryKey: ['profile', profileId, 'info']});
            await queryClient.invalidateQueries({queryKey: ['profile', profileId, 'friends']});
            await queryClient.invalidateQueries({queryKey: ['event_invites']});
            await queryClient.invalidateQueries({queryKey: ['shortcuts']});


        }
    });
    return {sendInvite, deleteInvite, acceptInvite};
}
