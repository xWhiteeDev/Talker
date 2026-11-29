import CustomText from "../../../../../Components/CustomText/CustomText";
import FlexContainer from "../../../../../Components/FlexContainer/FlexContainer";
import Interaction from "../../../../../Components/Interactions/Interaction";
import UserContent from "../../../../../Components/User/UserContent/UserContent";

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
    onClick: () => void;


}
export function Comment(props: CommentProps) {

    return <FlexContainer position="relative" padding="0.2rem" justifyContent="center" borderBottom="1px solid gray" width="100%" backgroundColor="white" height="fit-content" maxHeight="33vh" direction="column">
        <FlexContainer width="fit-content" >
            <UserContent onClick={props.onClick} avatar={props.avatar} fullName={props.fullName} contentType={"comment"} createdAt={props.createdAt} />
        </FlexContainer>
        <CustomText text={props.content} fontSize="1.2rem" />
        <FlexContainer  width="auto" height="auto" direction="row" alignItems="center">
            <Interaction interactionIcon="heart" width="auto" height="100%" count={props.reactionCount} isInteracted={props.isInteractedWithReactions} defaultColor="black" interactionColor={"#b80d6b"} onAction={props.onReactionClick} />
            <Interaction interactionIcon="saved" width="2vw" height="100%" isInteracted={props.isInteractedWithSave} interactionColor={'#a66f00'} defaultColor="black" />
        </FlexContainer>

    </FlexContainer>;
};