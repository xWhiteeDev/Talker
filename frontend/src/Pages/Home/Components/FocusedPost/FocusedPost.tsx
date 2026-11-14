import {useState, useRef} from "react";
import {debugAvatar} from "../../../../Assets/debug";
import Button from "../../../../Components/Button/Button";
import ContentCreator from "../../../../Components/Creator/ContentCreator";
import CustomText from "../../../../Components/CustomText/CustomText";
import FlexContainer from "../../../../Components/FlexContainer/FlexContainer";
import {Icon} from "../../../../Components/Icon/Icon";
import UserContent from "../../../../Components/User/UserContent/UserContent";
import {useNavigate, useOutletContext, useParams} from "react-router-dom";
import {useLike} from "../../../../Hooks/useLike";
import {usePost} from "../../../../Hooks/usePost";

export default function FocusedPost() {
    const {id} = useParams();
    const outlet = useOutletContext();
    const [commentText, setCommentText] = useState<string | undefined>('');
    const like = useLike();
    const post = usePost(+id);

    if (!id) {
        console.error('[FocusedPost]: ID Not reached');
        return;
    }
    const identifierReference = useRef<number>(+id);
    const nav = useNavigate();

    const getUserReactionColor = () => post.data && post.data.user_reaction ? '#b80d6b' : '#000000';

    return (post.data &&
        <FlexContainer scrollbarGutter="stable both-edges" position="relative" boxShadow="1px 1px 3px 1px #0000006b" padding="1vh" width="95%" gap="0.55vh" height="auto" backgroundColor="#f5f5f5fa" margin="1vh" borderRadius="10px" direction="column">
            <Button position="absolute" right="1rem" borderRadius="50px" backgroundColor="#00000013" withoutShadow text="X" fontSize="1.2rem" fontWeight="600" onClick={() => nav(-1)} />
            <UserContent avatar={debugAvatar} fullName={post.data.full_name} createdAt={post.data.created_at} visibleFor={post.data.visible_for} contentType="post" />
            <FlexContainer width="100%" height="auto" >
                <CustomText text={post.data.topic} fontWeight="600" fontSize="1.4rem" />
            </FlexContainer>
            <FlexContainer width="100%" height="auto" backgroundColor="#0000">
                <CustomText text={post.data.text} fontSize="1.2rem" />
            </FlexContainer>
            <FlexContainer gap="0.3vh" width="100%" alignItems="center" height="4.5vh" borderTop="1px solid #00000033" >
                <Icon name="heart" color={'#ff0000'} width="25" height="25" onClick={() => console.log('aha')} />
                <CustomText text={post.data.reaction_count} fontSize="1.4rem" fontWeight="600" color="#000000f1" />
            </FlexContainer>
            <FlexContainer justifyContent="flex-start" direction="column" width="100%" height="auto" >
                <ContentCreator
                    avatar={debugAvatar}
                    backgroundColor='#e6e6e6a4'
                    placeholder="Answer here..."
                    contentType="comment"
                    width="100%"
                    height="auto"
                    withBookmark={true}
                    bookmarkText="Author"
                    bookmarkColor="#4f3e8aa6"
                    boxShadow="1px 1px 2px 0.5px #0000003f"
                    buttonText="Publish"
                    setContentText={(content) => setCommentText(content)}
                    icons={[]}

                    contentText={commentText}
                />

            </FlexContainer>
            <FlexContainer gap="0.5rem" padding="0.2rem" overflowX="hidden" width="100%" height="auto" maxHeight="45vh" overflowY="auto" direction="column" >
                {/* {commentsHooker.comments.map(comment =>
                    <Comment
                        key={comment.id}
                        postId={identifierReference.current}
                        id={comment.id}
                        isInteractedWithComments={Boolean(comment.is_user_commented)}
                        isInteractedWithReactions={Boolean(comment.is_user_reacted)}
                        isInteractedWithSave={false}
                        avatar={debugAvatar}
                        content={comment.content}
                        fullName={comment.full_name}
                        createdAt={comment.created_at}
                        reactionCount={comment.sub_reactions_count}
                        subCommentsCount={comment.sub_comments_count} />
                )}
                {commentsHooker.comments.length > 2 && <div ref={observerReference} style={{background: 'red'}}></div>}
                {!commentsHooker.isNextCommentsComing && <FlexContainer width="100%" height="auto" alignItems="center" justifyContent="center">
                    <Icon name="comments" width="50" height="50" />
                    <CustomText text="Unable to load more comments." fontSize="1.2rem" fontWeight="600" />
                </FlexContainer>} */}
            </FlexContainer>


        </FlexContainer>);

}

// interface CommentProps {
//     id: number;
//     postId: number;
//     fullName: string;
//     createdAt: string;
//     avatar: string;
//     content: string;
//     reactionCount: number;
//     subCommentsCount: number;
//     isInteractedWithComments: boolean;
//     isInteractedWithReactions: boolean;
//     isInteractedWithSave: boolean;


// }
// function Comment(props: CommentProps) {
//     const [isReacting, setIsReacting] = useState(props.isInteractedWithReactions);
//     const [reactionCount, setReactionCount] = useState<number>(props.reactionCount);
//     const {addToComment} = useReaction();
//     const handlePushReaction = useCallback(async () => {
//         if (!props.id || !props.postId) return;
//         try {
//             const result = await addToComment(props.id, props.postId);
//             if (!result) {
//                 return;
//             }
//             setIsReacting(result.isReacting);
//             setReactionCount(result.reactionCount);
//         } catch (error) {
//             console.error(error);
//         }
//     }, [props.id]);
//     return <FlexContainer position="relative" padding="0.2rem" justifyContent="center" borderRadius="10px" boxShadow="-1px 2px 5px 1px #29282836" borderBottom="1px solid gray" width="100%" height="fit-content" maxHeight="33vh" direction="column">
//         <UserContent avatar={props.avatar} fullName={props.fullName} contentType={"comment"} createdAt={props.createdAt} />
//         <CustomText text={props.content} fontSize="1.2rem" />
//         <FlexContainer width="fit-content" height="auto" direction="row" alignItems="center">
//             <Interaction interactionIcon="heart" width="2vw" height="100%" count={reactionCount} isInteracted={isReacting} defaultInteractionColor={"#b80d6b"} onAction={async () => await handlePushReaction()} />
//             <Interaction interactionIcon="saved" width="2vw" height="100%" isInteracted={props.isInteractedWithSave} defaultInteractionColor={'#a66f00'} />
//         </FlexContainer>

//     </FlexContainer>;
// };