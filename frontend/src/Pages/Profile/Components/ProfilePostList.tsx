import type {NavigateFunction} from "react-router-dom";
import FlexContainer from "../../../Components/FlexContainer/FlexContainer";
import Post from "../../../Components/Post/Post";
import type {PostData} from "../../../Types/components/PostData";
import type {PinnedPostResponse} from "../../../Types/hooks/Interfaces.ts";

interface ProfilePostListProps {
    posts: PostData[] | undefined;
    hasNextPage: boolean;
    likeFunction(profileId: number): void;
    navigate: NavigateFunction;
    setExecutorReference: (reference: HTMLDivElement | null) => void;
    handlePinPost(id:number):Promise<PinnedPostResponse>
}


export default function ProfilePostList(props: ProfilePostListProps) {
    return <FlexContainer direction="column" gap="0.8rem" width="90%" alignItems="center" height="auto" backgroundColor="rgba(255, 255, 255, 0)" borderRadius="10px">
        {props.posts && props.posts.map((element: PostData) =>
            <Post key={element.id}
                  width="100%"
                  isUserPinPost={element.user_pin}
                  handlePinPost={props.handlePinPost}
                height="auto"
                topic={element.topic}
                related_user_name={element.related_user_full_name}
                text={element.text}
                authorName={element.full_name}
                addedAt={element.created_at}
                for={element.visible_for}
                avatarUrl={element.avatar}
                id={element.id}
                isUserReacted={element.user_reaction}
                isUserSaved={false}
                isUserCommented={element.user_comment}
                likeCount={element.reaction_count}
                commentsCount={element.comments_count}
                onReactionAdd={async () => {
                    props.likeFunction(element.id);
                }}
                onFocus={() => {props.navigate(`/post/${element.id}`);}}
                onUserClick={() => props.navigate(`/profile/${element.author_id}`)}
                onRelatedUserTagClick={() => props.navigate(`/profile/${element.related_user_id}`)} />
        )}

        {props.hasNextPage && <div style={{backgroundColor: 'red', flexShrink: 0, width: '100%', height: '1px'}} ref={props.setExecutorReference} />}
    </FlexContainer>;
}