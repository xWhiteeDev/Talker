import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useAPI} from "./useAPI";
import type {PostInsertDTO} from "./usePosts";
import type {PostData} from "../Types/components/PostData";

export default function useProfileActions(profileId: number) {
    const {request} = useAPI();
    const queryClient = useQueryClient();
    const addContent = useMutation({
        mutationKey: ['profile', profileId, 'posts'],
        mutationFn: async (payload: PostInsertDTO) => {
            const result = await request<PostData>('/api/posts/', 'POST', {data: payload});
            if (!result.success || !result.data) {
                throw new Error('Failed to create post for profile');
            }
            return result.data;
        },
        onSuccess() {
            queryClient.invalidateQueries({queryKey: ['profile', profileId, 'posts']});
            queryClient.invalidateQueries({queryKey: ['posts']});
        }
    })
    return {addContent};
}