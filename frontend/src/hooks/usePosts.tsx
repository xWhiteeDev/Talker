import {useState} from 'react';
import {useAPI} from './useAPI';
import type {IPost} from '../types/components/IPost';
import {EmitError} from '../lib/Error/EmitError';

export function usePosts() {
  const {request} = useAPI();
  const [latestPosts, setLatestPosts] = useState<IPost[] | undefined>(undefined);
  const [isLoading, setLoading] = useState<boolean>(false);
  const refresh = async (abortSignal?: AbortSignal) => {
    try {
      if (isLoading) return;
      const result = await request<IPost[]>('/api/posts/', 'GET', undefined, abortSignal);
      setLoading(true);
      if (!result.success || !result.data) {
        console.log('failed to get');
        throw new EmitError(500, 'Cannot load posts!');
      }
      setLatestPosts(result.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const clear = () => {
    setLatestPosts(undefined);
  };
  const changeState = (postId: number, key: keyof IPost, value: unknown) => {
    setLatestPosts((prev) => {
      if (!prev) return prev;
      return prev.map((post) => (post.id === postId ? {...post, [key]: value} : post));
    });
  };

  const loadMore = async (lastPostId: number, abortSignal?: AbortSignal): Promise<boolean> => {
    if (isLoading) return false;
    try {
      const result = await request<IPost[]>(`/api/posts/more/${lastPostId}`, 'GET', undefined, abortSignal);
      setLoading(true);

      if (result.success && result.data && result.data.length > 0) {
        setLatestPosts((prev) => {
          if (!result.data) return prev;
          if (!prev) {
            return result.data;
          }
          return [...result.data];
        });
      }
      return !!(result.data && result.data.length > 0);

    } catch (error) {
      console.error(error);
      return false;
    } finally {
      setLoading(false);
    }

  };
  return {refresh, isLoading, latestPosts, clear, changeState, loadMore, setLatestPosts};
}
