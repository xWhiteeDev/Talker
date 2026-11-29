import FlexContainer from "../../../../Components/FlexContainer/FlexContainer";
import {useNavigate, useParams, type NavigateFunction} from "react-router-dom";
import UserContent from "../../../../Components/User/UserContent/UserContent";
import CustomText from "../../../../Components/CustomText/CustomText";
import Button from "../../../../Components/Button/Button";
import {Icon} from "../../../../Components/Icon/Icon";
import type {PostData} from "../../../../Types/components/PostData";
import {usePost} from "../../../../Hooks/usePost";
import {useLike, type ClientCommentPayload} from "../../../../Hooks/useLike";
import useComments from "../../../../Hooks/useComments";
import Interaction from "../../../../Components/Interactions/Interaction";
import ContentCreator from "../../../../Components/Creator/ContentCreator";
import {useState} from "react";
import {Comment} from "./components/Comment";
import type {ServerComment} from "../../../../Types/hooks/Interfaces";

export default function PostPage() {
    const {id} = useParams();
    if (!id) throw new Error('ID not provided');
    const {data, isPending, isError} = usePost(Number(id));
    const nav = useNavigate();
    const like = useLike();
    const [commentsSentinel, setCommentsSentinel] = useState<HTMLDivElement | null>(null);
    const comments = useComments(+id, commentsSentinel);
    const [commentText, setCommentText] = useState<string | undefined>('');

    if (isPending) {
        return <div>Loading</div>;
    }
    if (isError) {
        return <div>Error occurred...</div>;
    }
    const post = data as PostData;
    return <FlexContainer backgroundColor="white" borderRadius="15px" width="100%" height="100%" direction="column" overflowX="hidden" >
        <FlexContainer width="100%" height="100%" direction="column" alignItems="flex-start" position="relative">
            <Button position="absolute" iconHeight="30" iconWidth="30" withoutShadow icon="arrow_r" backgroundColor="white" height="auto" right="1vh" borderRadius="50px" onClick={() => nav(-1)} />
            <FlexContainer padding="0.4rem" width="100%" height="auto" direction="row" alignItems="flex-start">
                <UserContent onClick={() => nav(`/profile/${post.author_id}`)} isExtended avatar={"https://content.spacex.com/cms-assets/assets/Flight_14_Website_Mobile_3_fb8b462f51.jpg"} fullName={post.full_name} contentType={"post"} createdAt={post.created_at} visibleFor={post.visible_for} />
            </FlexContainer>
            {
                post.topic &&
                <FlexContainer overflowY="auto" margin="0.1rem" borderBottom="1px solid gray" width="100%" height="4vh" maxHeight="10vh" direction="row" alignItems="flex-start" justifyContent="flex-start">
                    <CustomText text={post.topic} fontSize={"1.4rem"} fontWeight="600" />
                </FlexContainer>
            }

            <FlexContainer width="100%" height="auto" maxHeight="20vh" overflowY="auto" overflowX="hidden" padding="0.5rem">
                <CustomText maxHeight="10vh" text={post.text} fontSize={"1.2rem"} />
            </FlexContainer>

            <FlexContainer width="100%" height="60vh" direction="column" borderTop="1px solid gray" alignItems="center" >
                <FlexContainer padding="0.5rem" width="100%" height="auto" gap="0.8vh" alignItems="center" direction="row" borderBottom="1px solid gray">
                    <Interaction count={post.reaction_count} onAction={() => like.reactPost.mutate(+id)} isInteracted={post.user_reaction} interactionIcon="heart" iconHeight="30" iconWidth="30" defaultColor={"#000000"} width="auto" height="auto" interactionColor="#b80d6b" />
                    <Interaction count={post.comments_count} isInteracted={post.user_comment} interactionIcon="messages" iconHeight="30" iconWidth="30" defaultColor='black' width="auto" height="auto" interactionColor="#5381ca" />
                </FlexContainer>
                <CommentSection comments={comments.fetchedComments.data ?? []} commentSentinel={setCommentsSentinel} hasNextPage={comments.fetchedComments.hasNextPage} navigate={nav} likeFunc={like.reactComment.mutate} />

            </FlexContainer>
            <FlexContainer position="absolute" bottom="0" borderTop="1px solid gray" justifyContent="center" width="100%" height="10vh">
                <ContentCreator buttonText="Publish" setContentText={setCommentText} contentText={commentText} backgroundColor="white" avatar="https://content.spacex.com/cms-assets/assets/Flight_14_Website_Mobile_3_fb8b462f51.jpg" width={"98%"} height={"100%"} contentType={"comment"} icons={[]} placeholder="Add comment" onClick={() => commentText && commentText.length > 0 && comments.add.mutate({content: commentText}, {onSuccess: () => setCommentText(undefined)})} />
            </FlexContainer>
        </FlexContainer>

    </FlexContainer>;
}



interface CommentSectionProps {
    comments: ServerComment[];
    commentSentinel: React.Dispatch<React.SetStateAction<HTMLDivElement | null>>;
    hasNextPage: boolean;
    navigate: NavigateFunction;
    likeFunc: (payload: ClientCommentPayload) => void;
}

function CommentSection(props: CommentSectionProps) {
    return <FlexContainer overflowY="auto" alignItems="center" height="53vh" margin="0.2rem" width="95%" borderLeft="1px solid gray" borderRight="1px solid gray" direction="column" >
        {props.comments.map(comment => <Comment onClick={() => props.navigate(`/profile/${comment.user_id}`)} key={comment.id} onReactionClick={() => props.likeFunc({postId: comment.post_id, commentId: comment.id})} id={comment.id} postId={comment.post_id} fullName={comment.full_name} createdAt={comment.created_at} avatar={"https://content.spacex.com/cms-assets/assets/Flight_14_Website_Mobile_3_fb8b462f51.jpg"} content={comment.content} reactionCount={comment.sub_reactions_count} subCommentsCount={comment.sub_comments_count} isInteractedWithComments={false} isInteractedWithReactions={Boolean(comment.is_user_reacted)} isInteractedWithSave={false} />)}
        <div ref={props.commentSentinel} style={{height: '1px', width: '100%', flexShrink: 0}} />
        {!props.hasNextPage &&
            <FlexContainer width="100%" height="5vh" direction="row" alignItems="center" justifyContent="center" gap="0.5rem">
                <Icon name="comments" width="35" height="35" />
                <CustomText text="No more comments left" fontSize={"1.5rem"} />
            </FlexContainer>
        }
        {
            !props.comments || props.comments.length == 0 && <FlexContainer alignItems="center" justifyContent="center" height="45vh" margin="2%" width="95%" borderLeft="1px solid gray" borderRight="1px solid gray" direction="column" >
                <Icon name="comments" width="75" height="75" />
                <CustomText text="Comments section seems to be empty..." fontSize={"1.4rem"} fontWeight="600" />

            </FlexContainer>
        }
    </FlexContainer>;

}