import FlexContainer from "../../../../Components/FlexContainer/FlexContainer";
import {useNavigate, useParams} from "react-router-dom";
import UserContent from "../../../../Components/User/UserContent/UserContent";
import CustomText from "../../../../Components/CustomText/CustomText";
import Button from "../../../../Components/Button/Button";
import {Icon} from "../../../../Components/Icon/Icon";
import type {PostData} from "../../../../Types/components/PostData";
import {usePost} from "../../../../Hooks/usePost";
import {useLike} from "../../../../Hooks/useLike";
import useComments from "../../../../Hooks/useComments";
import Interaction from "../../../../Components/Interactions/Interaction";
import ContentCreator from "../../../../Components/Creator/ContentCreator";
import {useState} from "react";

export default function PostPage() {
    const {id} = useParams();
    if (!id) throw new Error('ID not provided');
    const {data: post, isPending, isError} = usePost(Number(id));
    const nav = useNavigate();
    const like = useLike();
    const [commentsSentinel, setCommentsSentinel] = useState<HTMLDivElement | null>(null);
    const comments = useComments(+id, commentsSentinel);
    const getUserReactionColor = () => post?.user_reaction ? '#b80d6b' : '#000000';
    const [commentText, setCommentText] = useState<string | undefined>('');

    if (isPending) {
        return <div>Loading</div>;
    }
    if (isError) {
        return <div>Error occurred...</div>;
    }
    const extendedPostData = post as PostData;
    return <FlexContainer backgroundColor="white" borderRadius="15px" width="100%" height="100%" direction="column" overflowX="hidden" >
        <FlexContainer width="100%" height="100%" direction="column" alignItems="flex-start" position="relative">
            <Button position="absolute" iconHeight="30" iconWidth="30" withoutShadow icon="arrow_r" backgroundColor="white" height="auto" right="1vh" borderRadius="50px" onClick={() => nav(-1)} />
            <FlexContainer padding="0.4rem" width="100%" height="auto" direction="row" alignItems="flex-start">
                <UserContent isExtended avatar={"https://content.spacex.com/cms-assets/assets/Flight_14_Website_Mobile_3_fb8b462f51.jpg"} fullName={extendedPostData.full_name} contentType={"post"} createdAt={extendedPostData.created_at} visibleFor={extendedPostData.visible_for} />
            </FlexContainer>
            {extendedPostData.topic && <FlexContainer overflowY="auto" margin="0.1rem" borderBottom="1px solid gray" width="100%" height="4vh" maxHeight="10vh" direction="row" alignItems="flex-start" justifyContent="flex-start">
                <CustomText text={extendedPostData.topic} fontSize={"1.4rem"} fontWeight="600" />
            </FlexContainer>}
            <FlexContainer width="100%" height="auto" maxHeight="20vh" overflowY="auto" overflowX="hidden" padding="0.5rem">
                <CustomText maxHeight="10vh" text={extendedPostData.text} fontSize={"1.2rem"} />
            </FlexContainer>
            <FlexContainer width="100%" height="60vh" direction="column" borderTop="1px solid gray" alignItems="center" >
                <FlexContainer width="100%" height="auto" gap="0.6vh" alignItems="center" direction="row" borderBottom="1px solid gray">
                    <FlexContainer padding="0.5rem" gap="0.5vh" alignItems="center" width="auto" height="100%" >
                        <Icon name="heart" width="30" color={getUserReactionColor()} height="30" onClick={() => like.reactPost.mutate(+id)} />
                        <CustomText text={extendedPostData.reaction_count} fontSize={"1.3rem"} />
                    </FlexContainer>
                    <FlexContainer padding="0.5rem" gap="0.5vh" alignItems="center" width="auto" height="100%">
                        <Icon name="reply" width="30" height="30" />
                        <CustomText text="0" fontSize={"1.3rem"} />
                    </FlexContainer>
                    <FlexContainer padding="0.5rem" gap="0.5vh" alignItems="center" width="auto" height="100%">
                        <Icon name="comments" width="30" height="30" />
                        <CustomText text={extendedPostData.comments_count} fontSize={"1.3rem"} />
                    </FlexContainer>
                </FlexContainer>
                {comments.fetchedComments.data && comments.fetchedComments.data.length > 0 && <FlexContainer overflowY="auto" alignItems="center" height="53vh" margin="0.2rem" width="95%" borderLeft="1px solid gray" borderRight="1px solid gray" direction="column" >
                    {comments.fetchedComments.data?.map(comment => <Comment key={comment.id} onReactionClick={() => like.reactComment.mutate({postId: comment.post_id, commentId: comment.id})} id={comment.id} postId={comment.post_id} fullName={comment.full_name} createdAt={comment.created_at} avatar={"https://content.spacex.com/cms-assets/assets/Flight_14_Website_Mobile_3_fb8b462f51.jpg"} content={comment.content} reactionCount={comment.sub_reactions_count} subCommentsCount={comment.sub_comments_count} isInteractedWithComments={false} isInteractedWithReactions={Boolean(comment.is_user_reacted)} isInteractedWithSave={false} />)}
                    <div ref={setCommentsSentinel} style={{height: '1px', width: '100%', flexShrink: 0}} />
                    {!comments.fetchedComments.hasNextPage && <FlexContainer width="100%" height="5vh" direction="row" alignItems="center" justifyContent="center" gap="0.5rem">
                        <Icon name="comments" width="55" height="55" />
                        <CustomText text="No more comments left" fontSize={"1.5rem"} />
                    </FlexContainer>}
                </FlexContainer>}
                {!comments.fetchedComments.data || comments.fetchedComments.data.length == 0 && <FlexContainer alignItems="center" justifyContent="center" height="45vh" margin="2%" width="95%" borderLeft="1px solid gray" borderRight="1px solid gray" direction="column" >
                    <Icon name="comments" width="75" height="75" />
                    <CustomText text="Comments section seems to be empty..." fontSize={"1.4rem"} fontWeight="600" />

                </FlexContainer>}
            </FlexContainer>
            <FlexContainer position="absolute" bottom="0" borderTop="1px solid gray" justifyContent="center" width="100%" height="10vh">
                <ContentCreator buttonText="Publish" setContentText={setCommentText} contentText={commentText} backgroundColor="white" avatar="https://content.spacex.com/cms-assets/assets/Flight_14_Website_Mobile_3_fb8b462f51.jpg" width={"98%"} height={"100%"} contentType={"comment"} icons={[]} placeholder="Add comment" onClick={() => commentText && commentText.length > 0 && comments.add.mutate({content: commentText}, {onSuccess: () => setCommentText(undefined)})} />
            </FlexContainer>
        </FlexContainer>

    </FlexContainer>;
}
interface CommentProps {
    id: number;
    postId: number;
    fullName: string;
    createdAt: string;
    avatar: string;
    content: string;
    reactionCount: number;
    subCommentsCount: number;
    isInteractedWithComments: boolean;
    isInteractedWithReactions: boolean;
    isInteractedWithSave: boolean;
    onReactionClick?: () => void;


}
function Comment(props: CommentProps) {

    return <FlexContainer position="relative" padding="0.2rem" justifyContent="center" borderBottom="1px solid gray" width="100%" backgroundColor="white" height="fit-content" maxHeight="33vh" direction="column">
        <UserContent avatar={props.avatar} fullName={props.fullName} contentType={"comment"} createdAt={props.createdAt} />
        <CustomText text={props.content} fontSize="1.2rem" />
        <FlexContainer width="fit-content" height="auto" direction="row" alignItems="center">
            <Interaction interactionIcon="heart" width="2vw" height="100%" count={props.reactionCount} isInteracted={props.isInteractedWithReactions} defaultInteractionColor={"#b80d6b"} onAction={props.onReactionClick} />
            <Interaction interactionIcon="saved" width="2vw" height="100%" isInteracted={props.isInteractedWithSave} defaultInteractionColor={'#a66f00'} />
        </FlexContainer>

    </FlexContainer>;
};