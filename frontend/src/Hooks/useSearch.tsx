import {useQuery} from "@tanstack/react-query";
import {useAPI} from "./useAPI";
import type {SearchResult} from "../Types/components/Search";

export const SEARCH_SUMMARY_LIMIT = 20;

export function useSearch(phrase: string | undefined) {
    const {request} = useAPI();
    return useQuery<SearchResult[]>({
        queryKey: ['search', phrase],
        queryFn: async ({signal}) => {
            const result = await request<SearchResult[]>('/api/search', 'GET', {signal, query: {search: phrase, limit: SEARCH_SUMMARY_LIMIT}});
            if (!result.success) throw new Error('Failed to search');
            return result.data ?? [];
        },
        enabled: !!phrase && phrase.trim().length > 0,
        staleTime: 60_000,
        refetchOnWindowFocus:false,

    });
}
