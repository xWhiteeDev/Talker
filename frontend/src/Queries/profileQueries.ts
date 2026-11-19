import {queryOptions} from "@tanstack/react-query";
import type {PostData} from "../Types/components/PostData";
import type {ProfileHeaderData, ProfileFriendsData, ProfileInfoData} from "../Types/queries/queries";


export const profileQueries = {
    queryProfilePosts: (id: number, fn: () => Promise<PostData[]>) => queryOptions({queryKey: ['profile', id, 'posts'], queryFn: fn}),
    queryProfileHeader: (id: number, fn: () => Promise<ProfileHeaderData>) => queryOptions({queryKey: ['profile', id, 'header'], queryFn: fn}),
    queryProfileInfo: (id: number, fn: () => Promise<ProfileInfoData>) => queryOptions({queryKey: ['profile', id, 'info'], queryFn: fn}),
    queryProfileFriends: (id: number, fn: () => Promise<ProfileFriendsData[]>) => queryOptions({queryKey: ['profile', id, 'friends'], queryFn: fn})
};