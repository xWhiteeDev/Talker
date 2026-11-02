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
  const [reactions, setReactions] = useState<Record<number, IModifiedReactionState>>({});
  
  return (
    <FlexContainer width="100%" height="100%" direction="column" alignItems='center' overflowY='hidden' >
      <Outlet context={{addReaction: add, nav: nav, loadMore: props.loadMore, isLoading, beginPosts: posts ?? props.latestPosts, latestPosts: props.latestPosts, reactions, setReactions}} />
    </FlexContainer>
  );
}
