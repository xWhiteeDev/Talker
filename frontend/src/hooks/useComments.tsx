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
    const [isPending, setIsPending] = useState(false);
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
        try {
            if (isPending) {
                console.error('[useComments]: Script detected mult-request task.');
                return;
            }
            const payload: ICommentPayload = {
                postId,
                parentId: null,
                content
            };
            setIsPending(true);
            const result = await request<IServerComment>('/api/comments/', 'POST', payload);
            if (result.success && result.data) {
                const passedComment: IServerComment | undefined = result.data;

                setComments((existingComments) => {
                    if (!passedComment) {
                        return existingComments ?? [];
                    }
                    return [passedComment, ...existingComments];
                });
                return passedComment
            }
            return result.data;
        } catch (error) {
            console.error('Script reached some error in useComments hook, more info below:');
            console.error(JSON.stringify(error));
            return;
        } finally {
            setIsPending(false);
        }
    };
    const getNextComment = async (postId: number, lastViewedCommentId: number, supplyCount = 5): Promise<boolean> => {
        if (isNaN(postId)) {
            console.error(`[useComments]: Argument type invalid`);
            return false;
        }
        try {
            if (isPending) return false;
            const requestEndpoint: string = `/api/comments/${postId}?lastViewedCommentId=${lastViewedCommentId}&supplyCount=${supplyCount}`;
            const suppliedComments = await request<IServerComment[]>(requestEndpoint, 'GET');
            setIsPending(true);
            if (suppliedComments.success && suppliedComments.data) {
                console.log(suppliedComments.data);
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
            setIsPending(false);
        }

    };
    const remove = async (commentId: number) => {

    };
    const update = async (commentId: number, content: string) => {

    };
    const begin = async (postId: number) => {
        if (comments.length > 0) {
            console.error(`[useComments]: You can only use begin when comments wasnt fetched before!`);
            return;
        }
        if (isNaN(postId)) {
            console.error(`[useComments]: Argument type invalid`);
            return;
        }
        try {
            if (isPending) return;
            const requestEndpoint: string = `/api/comments/${postId}`;
            const suppliedComments = await request<IServerComment[]>(requestEndpoint, 'GET');
            setIsPending(true);
            console.log('begin');
            if (suppliedComments.success && suppliedComments.data) {
                setComments((existingComments) => {
                    const newComments: IServerComment[] | undefined = suppliedComments.data;
                    console.log(newComments);
                    if (!newComments) {
                        return existingComments ?? [];
                    }
                    return [...existingComments, ...newComments];
                });
            }

        } catch (error) {
            console.error('Script reached some error in useComments hook, more info below:');
            console.error(JSON.stringify(error));
        }
        finally {
            setIsPending(false);
        }
    };
    return {addToPost, getNextComment, remove, update, begin, comments, setComments};
}