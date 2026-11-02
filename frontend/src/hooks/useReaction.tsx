import {useState} from 'react';
import {useAPI} from './useAPI';
import type {IModifiedReactionState} from '../types/components/hooks/Interfaces';

export function useReaction() {
  const {request, isLoading} = useAPI();
  const [isPending, setPending] = useState<boolean>(false);
  const add = async (postId: number) => {
    if (!postId || isNaN(postId) || typeof postId === 'string') return;
    try {
      if (isPending) {
        console.error('[LOOP]:Existing request is already pushed! Try later...');
        return;
      }
      setPending(true);
      const result = await request<IModifiedReactionState>('/api/postReactions/', 'POST', {postId});
      return result.data;
    } catch (error) {
      return;
    } finally {
      setPending(false);

    }
  };
  const addToComment = async (commentId: number, postId: number) => {
    if (!commentId || isNaN(commentId) || typeof commentId === 'string') return;
    try {
      if (isPending) {
        console.error('[LOOP]:Existing request is already pushed! Try later...');
        return;
      }
      setPending(true);
      const payload = {
        comment_id: commentId,
        post_id: postId
      };
      const result = await request<IModifiedReactionState>('/api/commentReactions/', 'POST', payload);
      return result.data;
    } catch (error) {
      return;
    } finally {
      setPending(false);

    }
  };
  const remove = async (postId: number) => {
    if (!postId || isNaN(postId) || typeof postId === 'string') return false;
    try {
      if (isPending) {
        console.error('[LOOP]:Existing request is already pushed! Try later...');
        return;
      }
      setPending(true);
      const result = await request('/api/postReactions/', 'DELETE', postId);
      return result.success;
    } catch (error) {
      return false;
    }
    finally {
      setPending(false);
    }
  };
  return {isLoading, add, remove, addToComment};
}
