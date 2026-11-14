import {keepPreviousData, QueryClient, useInfiniteQuery, type InfiniteData, type QueryFunctionContext, type QueryMeta} from "@tanstack/react-query";
import {useEffect, useRef} from "react";


interface InfiniteQueryFunctionParams {
    client: QueryClient;
    queryKey: string[];
    signal: AbortSignal;
    pageParam: unknown;
    meta: QueryMeta | undefined;
}

export interface IntersectionObserverProps {
    infiniteQueryFn: () => void;
}


export interface UseIntersectionObserverOptions<TPage, TData = InfiniteData<TPage, unknown>> {
    queryKey: unknown[];
    infiniteQueryFn: (params: QueryFunctionContext) => Promise<TPage>;
    initialPageParam: unknown;
    getNextPageParam: (lastPage: TPage, allPages: TPage[]) => unknown;
    transformData?: (data: InfiniteData<TPage, unknown>) => TData;
    enabled?: boolean;
    staleTime?: number;
}

export default function useIntersectionObserver<TPage, TData = InfiniteData<TPage, unknown>>(executorReference: HTMLDivElement | null, options: UseIntersectionObserverOptions<TPage, TData>, intersectionObserverOptions?: IntersectionObserverInit) {
    const {queryKey, infiniteQueryFn, initialPageParam, getNextPageParam, transformData, enabled = true, staleTime = 120_000} = options;
    const scrollRef = useRef<HTMLDivElement | null>(null);
    const query = useInfiniteQuery<TPage, Error, TData, unknown[], unknown>({
        queryKey: queryKey,
        queryFn: async (params) => infiniteQueryFn(params),
        initialPageParam: initialPageParam,
        getNextPageParam: getNextPageParam,
        select: transformData as ((data: InfiniteData<TPage, unknown>) => TData) | undefined,
        staleTime,
        enabled,
        refetchOnWindowFocus: false
    });
    const {hasNextPage, isFetching} = query;
    const defaultIntersectionCallback = async (entries: IntersectionObserverEntry[]) => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                if (isFetching || !hasNextPage) return;
                await query.fetchNextPage();
                console.log('Fetch next page');
            }
        }
    };

    useEffect(() => {
        if (!executorReference) {
            console.warn('Executor reference is null');
            return;
        }
        const observer = new IntersectionObserver(defaultIntersectionCallback, {root: scrollRef.current ?? null, ...intersectionObserverOptions});
        observer.observe(executorReference);
        return () => observer.disconnect();
    }, [executorReference, hasNextPage, isFetching]);
    return {query, observer: {scrollRef}};
};