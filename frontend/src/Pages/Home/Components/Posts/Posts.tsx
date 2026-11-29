import FlexContainer from "../../../../Components/FlexContainer/FlexContainer";
import type {PostData, PostsPage} from "../../../../Types/components/PostData";
import Button from "../../../../Components/Button/Button";
import {useNavigate} from "react-router-dom";
import {usePosts} from "../../../../Hooks/usePosts";
import {useLike} from "../../../../Hooks/useLike";
import {useState, } from "react";
import PostCreator from "../PostCreator/PostCreator";
import useIntersectionObserver from "../../../../Hooks/useIntersectionObserver";
import Post from "../../../../Components/Post/Post";
import {Icon} from "../../../../Components/Icon/Icon";
import CustomText from "../../../../Components/CustomText/CustomText";
import Shortcuts from "./components/Shortcuts";

export default function Posts() {
    const nav = useNavigate();
    const {load} = usePosts();
    const [executorReference, setExecutorReference] = useState<HTMLDivElement | null>(null);

    const {query, observer} = useIntersectionObserver<PostsPage, PostData[]>(executorReference, {
        queryKey: ['posts'],
        infiniteQueryFn: load,
        initialPageParam: null,
        getNextPageParam: (lastPage) => lastPage.next_cursor,
        transformData: (data) => data.pages.flatMap(page => page.posts),

    });
    const like = useLike();
    const [isPostCreatorShown, showPostCreator] = useState<boolean>(false);
    if (query.isPending) {
        return <div>Loading</div>;
    }
    if (query.isError) {
        return <div>Error occurred...</div>;
    }
    const flattedPosts = query.data;
    return flattedPosts && <FlexContainer width="100%" height="100%" direction="row" justifyContent="center"  >
        <FlexContainer ref={observer.scrollRef} gap="0.5rem" blur={isPostCreatorShown ? '15px' : undefined} width="80%" height="100%" direction="column" overflowY={isPostCreatorShown ? 'hidden' : 'auto'} alignItems="center" position="relative">
            {flattedPosts.map((element: PostData) =>
                <Post key={element.id} width="100%" height="15vh" topic={element.topic} 
                related_user_name={element.related_user_full_name} text={element.text} 
                authorName={element.full_name} addedAt={element.created_at} 
                for={element.visible_for} 
                avatarUrl={"https://www.drivetest.de/wp-content/uploads/2019/08/drivetest-avatar-m.png"} 
                id={element.id} isUserReacted={element.user_reaction} 
                isUserSaved={false} 
                isUserCommented={element.user_comment} likeCount={element.reaction_count} commentsCount={element.comments_count} onReactionAdd={async () => {
                    like.reactPost.mutate(element.id);
                }}
                    onFocus={() => {nav(`/post/${element.id}`);}}
                    onUserClick={() => nav(`/profile/${element.author_id}`)}
                    onRelatedUserTagClick={() => nav(`/profile/${element.related_user_id}`)} />
            )}

            <div style={{height: '15px', width: '100%', flexShrink: 0}} ref={setExecutorReference}></div>
            {!query.hasNextPage &&
                <FlexContainer width="100%" height="5vh" direction="row" alignItems="center" justifyContent="center" gap="0.5rem">
                    <Icon name="posts" width="45" height="45" />
                    <CustomText text="No more posts" fontSize={"1.7rem"} fontWeight="600" />
                </FlexContainer>
            }
        </FlexContainer>
        {isPostCreatorShown &&
            <FlexContainer position="absolute" width="100%" height="70%" backgroundColor="#0000" alignItems="center" justifyContent="center">
                <PostCreator visiblityController={showPostCreator} />
            </FlexContainer>}
        <Button onClick={() => showPostCreator((prev) => !prev)} width="auto" padding="1rem" fontSize="1.1rem" right="1vh" iconWidth="25" iconHeight="25" itemsJustifyPosition="center" itemsAlignPosition="center" borderRadius="40px" bottom="1vh" height="auto" backgroundColor="#c0bfbe2f" position="fixed" icon="add_post" />

        <FlexContainer width="45%" backgroundColor="#0000000a"  borderRadius="10px" height="95%" >
            <Shortcuts />
        </FlexContainer>
    </FlexContainer>;
}