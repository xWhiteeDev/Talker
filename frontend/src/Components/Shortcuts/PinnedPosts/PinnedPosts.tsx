import FlexContainer from "../../FlexContainer/FlexContainer.tsx";
import Window from "../../Window/Window.tsx";
import type {PinnedPostsMemberProps, PinnedPostsProps} from "./types.ts";
import UserContent from "../../User/UserContent/UserContent.tsx";
import CustomText from "../../CustomText/CustomText.tsx";
import Interaction from "../../Interactions/Interaction.tsx";
import Button from "../../Button/Button.tsx";
import {Icon} from "../../Icon/Icon.tsx";

export function PinnedPosts(props:PinnedPostsProps) {
    return <Window  withShadow={true} barColor={'rgba(136, 136, 136, 0.7)'} onClick={props.onFocus} icon="pin" flexDirection="column" display="flex" description="Pinned post" width={"90%"} backgroundColor="white" minHeight={"12vh"} height={'12vh'} maxHeight={"12vh"}>
        {(props.data) && <FlexContainer position={'relative'} width="auto" height="95%" alignItems="center" justifyContent="center" >
            <Button iconColor={'#df2b2b'} onClick={async()=> props.data && await props.handleUnpin(props.data.pinned_id)} icon={'unpin'} top={'0'} right={'0'}  withoutShadow={true} backgroundColor={'rgb(0 0 0 / 0)'} position={'absolute'}/>
            <PinnedPostMember navigate={props.navigate} userCommented={props.data.is_user_commented} userReacted={props.data.is_user_reacted}  postCreatedAt={props.data.post_created_at} pinId={props.data.pinned_id} authorName={props.data.author_name} authorAvatar={props.data.author_avatar} authorId={props.data.author_id} postId={props.data.post_id} postContent={props.data.post_content} postReactionCount={props.data.post_reaction_count} postCommentsCount={props.data.post_comments_count}/>
        </FlexContainer>}
        {
            !props.data && <FlexContainer  width="auto" height="95%" alignItems="center" justifyContent="center" >
                <Icon name={'posts'} width={'45'} height={'45'}/>
                <CustomText text={'No pinned post detected'} fontWeight={'600'} />
            </FlexContainer>
        }
    </Window>
}



function PinnedPostMember(props:PinnedPostsMemberProps) {
    return (
        <FlexContainer width={'100%'} direction={'column'} alignItems={'flex-start'} height={'98%'} backgroundColor={'rgb(241 241 241 / 0.7)'} borderRadius={'10px'}>
            <UserContent onClick={()=> props.navigate(`/profile/${props.authorId}`)} isExtended={false} avatar={props.authorAvatar} fullName={props.authorName} contentType={'post'} createdAt={props.postCreatedAt}/>
            <FlexContainer  width={'100%'} height={'56%'} direction={'row'}>
                <FlexContainer  width={'75%'} minWidth={'0'}  overflowX={'hidden'}>
                    <CustomText onClick={()=>props.navigate(`/post/${props.postId}`)} overflowWrap={'anywhere'} overflow={'hidden'} whiteSpace={'nowrap'} text={props.postContent} fontWeight={'600'} fontSize={'1.4rem'}/>
                </FlexContainer>
                <FlexContainer  width={'30%'} height={'100%'} alignItems={'center'} direction={'column'} borderLeft={'1px solid black'}>
                    <Interaction interactionIcon={'heart'} width={'15'} height={'15'} isInteracted={props.userReacted} defaultColor={'#000000'} interactionColor={"#b80d6b"} count={props.postReactionCount}/>
                    <Interaction interactionIcon={'messages'} width={'15'} height={'15'} isInteracted={props.userCommented} defaultColor={'#000000'} interactionColor="#5381ca" count={props.postCommentsCount}/>
                </FlexContainer>
            </FlexContainer>
        </FlexContainer>
    )
}