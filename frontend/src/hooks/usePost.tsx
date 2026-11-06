import {useState} from "react";
import type {IPost} from "../types/components/IPost";
import {useAPI} from "./useAPI";

export function usePost() {
    const {request} = useAPI();
    const [post, setPost] = useState<IPost | null>(null);
    const [isLoading, setLoading] = useState<boolean>(true);
    const get = async (id: number, abortSignal?: AbortSignal): Promise<boolean> => {
        try {
            const result = await request<IPost>(`/api/posts/${id}`, 'GET', undefined, abortSignal);
            if (result.success && result.data) {
                setPost(result.data);
                console.log('[POST]: Post successfuly loaded and injected into state!');
            }
            return true;
        } catch (error) {
            console.error(error);
            return false;
        } finally {
            setLoading(false);
        }
    };
    return {isLoading, get, post};
}