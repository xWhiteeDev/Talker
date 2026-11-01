import {usePosts} from '../../../../../../hooks/usePosts';
import FlexContainer from '../../../../../Components/FlexContainer/FlexContainer';
import PostContainer from './sub/PostContainer/PostContainer';
import PostCreator from './sub/PostCreator/PostCreator';

export default function ContentList() {
  const {loadMore, latestPosts,setLatestPosts} = usePosts();

  return (
    <FlexContainer width="100%" height="100%" alignItems="flex-start" justifyContent="flex-start" direction="column" overflowY="auto" >
      <PostCreator setLatestPosts={setLatestPosts} />
      <PostContainer latestPosts={latestPosts} loadMore={loadMore} />
    </FlexContainer>
  );
}
