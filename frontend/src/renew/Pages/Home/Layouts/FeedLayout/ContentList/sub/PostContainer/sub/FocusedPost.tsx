import {useState, useLayoutEffect, useEffect, useCallback} from "react";
import {useOutletContext, useParams} from "react-router-dom";
import {usePost} from "../../../../../../../../../hooks/usePost";
import {useReaction} from "../../../../../../../../../hooks/useReaction";
import {debugAvatar} from "../../../../../../../../Assets/debug";
import ContentCreator from "../../../../../../../../Components/Creator/ContentCreator";
import CustomText from "../../../../../../../../Components/CustomText/CustomText";
import FlexContainer from "../../../../../../../../Components/FlexContainer/FlexContainer";
import {LoadingPage} from "../../../../../../../../Components/ProtectedRoute/page/LoadingPage";
import {Icon} from "../../../../../../../../Components/Icon/Icon";
import UserContent from "../../../../../../../../Components/User/UserContent/UserContent";
import Interaction from "../../../../../../../../Components/Interactions/Interaction";
import Button from "../../../../../../../../Components/Button/Button";
import type {IChildOutletContext} from "../types";
import type {IModifiedReactionState} from "../../../../../../../../../types/components/hooks/Interfaces";
import useComments from "../../../../../../../../../hooks/useComments";
import useIntersectionObserver from "../../../../../../../../../hooks/useIntersectionObserver";


export default function FocusedPost() {

    const {id} = useParams();
    const {get, isLoading, post} = usePost();
    const {setReactions, reactions, nav, addReaction} = useOutletContext<IChildOutletContext>();
    const {comments, getNextComment, addToPost} = useComments();
    if (!id) {
        return false;
    }
    const getUserReactionColor = (): string => {
        const currPost = reactions[+id];
        return currPost && currPost.isReacting ? '#b80d6b' : 'rgba(0, 0, 0, 0.88)';
    };

    useLayoutEffect(() => {
        const controller = new AbortController();
        (async () => {
            try {
                await get(+id, controller.signal);
                await getNextComment(+id, undefined, undefined, controller.signal);
            } catch (error) {
                console.error(error);
            }
        })();
        return () => {
            controller.abort('Cleanup in useLayoutEffect');
        };
    }, []);

    useEffect(() => {
        if (!post) return;
        setReactions((p) => {
            const newPayload: IModifiedReactionState = {
                isReacting: Boolean(post.userReaction),
                reactionCount: post.reactionCount
            };
            if (!p[+id]) {
                return {[+id]: newPayload};
            }

            return {...p, [+id]: newPayload};
        });
    }, [post]);

    const handlePushReaction = useCallback(async () => {
        if (!post) return;
        try {
            const result = await addReaction(post.id);

            if (result) {
                setReactions((prev) => ({...prev, [+id]: result}));

            };
        } catch (error) {
            console.error(error);
        }
    }, [post]);

    const handlePushComment = useCallback(async (content: string) => {
        if (!post) return;
        try {
            await addToPost(+id, content);
        } catch (error) {
            console.error(error);
        }
    }, [post]);
    const callback = (entities: IntersectionObserverEntry[]) => {

        entities.forEach(async (e) => {
            if (e.isIntersecting) {
                if (!comments) {
                    console.error('Not loaded');
                    return;
                }
                const res = await getNextComment(+id, comments[comments.length - 1].id, 5);
                if (!res) {
                    setIsListEmpty(true);
                }
            }
        });
    };
    const {observerReference, scrollReference, setIsListEmpty, isNextListEmpty} = useIntersectionObserver(callback, {threshold: 1});
    return (
        !isLoading && reactions && post ? <FlexContainer position="relative" boxShadow="1px 1px 3px 1px #0000006b" padding="1vh" width="95%" gap="0.35vh" height="auto" backgroundColor="#f5f5f5fa" margin="1vh" borderRadius="10px" direction="column">
            <Button position="absolute" right="1rem" borderRadius="50px" backgroundColor="#00000013" withoutShadow text="X" fontSize="1.2rem" fontWeight="600" onClick={() => nav(-1)} />

            <UserContent avatar={debugAvatar} fullName={post.fullName} createdAt={post.created_at} visibleFor={post.visible_for} contentType="post" />
            <FlexContainer width="100%" height="auto" >
                <CustomText text={post.topic} fontWeight="600" fontSize="1.4rem" />
            </FlexContainer>
            <FlexContainer width="100%" height="auto" backgroundColor="#0000">
                <CustomText text={post.text} fontSize="1.2rem" />
            </FlexContainer>
            <FlexContainer gap="0.3vh" width="100%" alignItems="center" height="4.5vh" borderTop="1px solid #00000033" borderBottom="1px solid #00000033">
                <Icon name="heart" color={getUserReactionColor()} width="25" height="25" onClick={handlePushReaction} />
                <CustomText text={reactions[+id] ? reactions[+id].reactionCount : 0} fontSize="1.4rem" fontWeight="600" color="#000000f1" />
            </FlexContainer>
            <FlexContainer justifyContent="flex-start" gap="1vh" alignItems="flex-start" direction="column" width="100%" minHeight="10vh" height="auto" >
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
                    icons={[]}
                    onClick={handlePushComment}
                />

            </FlexContainer>
            <FlexContainer width="100%" height="auto" maxHeight="30vh" overflowY="auto" direction="column" ref={scrollReference}>
                {comments.map(comment => <Comment key={comment.id} postId={post.id} id={comment.id} isInteractedWithComments={Boolean(comment.isUserCommented)} isInteractedWithReactions={Boolean(comment.isUserReacted)} isInteractedWithSave={false} avatar={debugAvatar} content={comment.content} fullName={comment.fullName} createdAt={comment.createdAt} reactionCount={comment.subReactionCount} subCommentsCount={comment.subCommentsCount} />)}
                {!isNextListEmpty && comments.length > 5 && <div ref={observerReference}></div>}
                {isNextListEmpty && <FlexContainer width="100%" height="auto" alignItems="center" justifyContent="center">
                    <Icon name="comments" width="50" height="50" />
                    <CustomText text="Unable to load more comments." fontSize="1.2rem" fontWeight="600" />
                </FlexContainer>}
            </FlexContainer>


        </FlexContainer> : <LoadingPage />
    );
}


interface ICommentProps {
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


}
function Comment(props: ICommentProps) {
    const [isReacting, setIsReacting] = useState(props.isInteractedWithReactions);
    const [reactionCount, setReactionCount] = useState<number>(props.reactionCount);

    const {addToComment} = useReaction();
    const handlePushReaction = useCallback(async () => {
        if (!props.id || !props.postId) return;
        try {
            const result = await addToComment(props.id, props.postId);
            if (!result) {
                return;
            }
            setIsReacting(result.isReacting);
            setReactionCount(result.reactionCount);
        } catch (error) {
            console.error(error);
        }
    }, [props.id]);
    return <FlexContainer backgroundColor="white" padding="0.2rem" borderBottom="1px solid gray" width="100%" height="auto" maxHeight="35vh" direction="column">
        <UserContent avatar={props.avatar} fullName={props.fullName} contentType={"comment"} createdAt={props.createdAt} />
        <CustomText text={props.content} fontSize="1.2rem" />
        <FlexContainer width="10vw" height="4vh" direction="row">
            <Interaction interactionIcon="heart" width="2vw" height="100%" count={reactionCount} isInteracted={isReacting} defaultInteractionColor={"#b80d6b"} onAction={async () => await handlePushReaction()} />
            <Interaction interactionIcon="comments" width="2vw" height="100%" count={props.subCommentsCount ?? 0} isInteracted={props.isInteractedWithComments} defaultInteractionColor={"#365c99"} />
            <Interaction interactionIcon="saved" width="2vw" height="100%" isInteracted={props.isInteractedWithSave} defaultInteractionColor={'#a66f00'} />
        </FlexContainer>
    </FlexContainer>;
};