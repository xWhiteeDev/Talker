import {useState} from "react";
import {useAPI} from "./useAPI";
import type {IServerComment} from "../types/components/hooks/Interfaces";

interface ICommentPayload {
    postId: number;
    content: string;
    parentId: number | null;
}


export default function useComments() {
    const {request} = useAPI();
    const [isAdding, setIsAdding] = useState(false);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [comments, setComments] = useState<IServerComment[]>([]);

    const addToPost = async (postId: number, content: string) => {
        if (postId == undefined || !content) {
            console.error('[useComments]: Arguments not passed');
            return;
        }
        if (typeof postId === 'string') {
            console.warn('[useComments]: Passed postId is not a string! Should be a number, script will convert it into number - But take care about it.');
            postId = Number(postId);
        }
        if (isAdding) {
            console.error('[useComments]: One task is actually working!');
            return;
        }
        try {
            setIsAdding(true);
            const payload: ICommentPayload = {
                postId,
                parentId: null,
                content
            };
            const result = await request<IServerComment>('/api/comments/', 'POST', payload);
            if (result.success && result.data) {
                const passedComment: IServerComment | undefined = result.data;
                setComments((existingComments) => {
                    if (!passedComment) {
                        return existingComments ?? [];
                    }
                    return [passedComment, ...existingComments];
                });
                return passedComment;
            }
            return result.data;
        } catch (error) {
            console.error('Script reached some error in useComments hook, more info below:');
            console.error(JSON.stringify(error));
            return;
        } finally {
            setIsAdding(false);
        }
    };
    const getNextComment = async (postId: number, lastViewedCommentId?: number, supplyCount?: number): Promise<boolean> => {
        if (isNaN(postId)) {
            console.error(`[useComments]: Argument type invalid`);
            return false;
        }
        if (isLoadingMore) {
            console.error('[useComments]: One task is actually working!');
            return false;
        }
        try {
            setIsLoadingMore(true);
            const requestEndpoint: string = lastViewedCommentId && supplyCount ? `/api/comments/${postId}?lastViewedCommentId=${lastViewedCommentId}&supplyCount=${supplyCount}` : `/api/comments/${postId}`;
            const suppliedComments = await request<IServerComment[]>(requestEndpoint, 'GET');
            if (suppliedComments.success && suppliedComments.data) {
                setComments((existingComments) => {
                    const newComments: IServerComment[] | undefined = suppliedComments.data;
                    if (!newComments) {
                        return existingComments ?? [];
                    }
                    return [...existingComments, ...newComments];
                });
                return true;
            } else {
                return false;
            }

        } catch (error) {
            console.error('Script reached some error in useComments hook, more info below:');
            console.error(JSON.stringify(error));
            return false;
        }
        finally {
            setIsLoadingMore(false);
        }


    };
    return {addToPost, getNextComment, comments, setComments};

};
