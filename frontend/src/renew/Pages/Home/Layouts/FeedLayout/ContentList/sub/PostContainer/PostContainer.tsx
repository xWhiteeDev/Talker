import {Outlet, useLoaderData, useNavigate} from 'react-router-dom';
import {useReaction} from '../../../../../../../../hooks/useReaction';
import FlexContainer from '../../../../../../../Components/FlexContainer/FlexContainer';
import useIntersectionObserver from '../../../../../../../../hooks/useIntersectionObserver';
import {useState} from 'react';
import type {IModifiedReactionState} from '../../../../../../../../types/components/hooks/Interfaces';
import type {IPost} from '../../../../../../../../types/components/IPost';



interface IPostContainerProps {
  latestPosts: IPost[] | undefined;
  loadMore: (lastPostId: number) => Promise<boolean>;
}
export default function PostContainer(props: IPostContainerProps) {

  const {add, isLoading} = useReaction();
  const nav = useNavigate();
  const posts = useLoaderData();


  const callback = async (entities: IntersectionObserverEntry[]) => {
    entities.forEach(async (e) => {
      if (e.isIntersecting) {
        if (!posts) {
          return;
        }
        try {
          let result;
          if (!props.latestPosts) {
            result = await props.loadMore(posts[posts.length - 1].id);
          } else {
            result = await props.loadMore(props.latestPosts[props.latestPosts.length - 1].id);
          }
          if (!result) {
            setIsListEmpty(true);
          }
        } catch (error) {
          console.error(error);
        }

      }
    });
  };
  const {observerReference, scrollReference, setIsListEmpty, isNextListEmpty} = useIntersectionObserver(callback, {threshold: 0.9});
  const [reactions, setReactions] = useState<Record<number, IModifiedReactionState>>({});
  return (
    <FlexContainer width="100%" height="100%" direction="column" alignItems='center' overflowY='hidden' >
      <Outlet context={{addReaction: add, nav: nav, isLoading, beginPosts: posts ?? props.latestPosts, latestPosts:props.latestPosts, observerReference, scrollReference, isNextListEmpty, reactions, setReactions}} />
    </FlexContainer>
  );
}
