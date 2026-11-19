import {useNavigate, useParams} from "react-router-dom";
import CustomText from "../../Components/CustomText/CustomText";
import FlexContainer from "../../Components/FlexContainer/FlexContainer";
import UserAvatar from "../../Components/User/UserAvatar/UserAvatar";
import Button from "../../Components/Button/Button";
import {Icon} from "../../Components/Icon/Icon";
import {useState} from "react";
import EditableArea from "../../Components/EditableArea/EditableArea";
import useProfile from "../../Hooks/useProfile";
import Post from "../../Components/Post/Post";
import {debugAvatar} from "../../Assets/debug";
import {useLike} from "../../Hooks/useLike";
import {usePosts} from "../../Hooks/usePosts";
import useFriends from "../../Hooks/useFriends";
import type {TRelation} from "../../Types/Unions";
import type {ButtonProps} from "../../Components/Button/types";


interface ButtonsSelectionData {
    status: TRelation;
    elements: Pick<ButtonProps, 'icon' | 'onClick' | 'disabled'>[];
}


export default function Profile() {
    const params = useParams();
    if (!params.id) return;
    const [profilePostContent, setProfilePostContent] = useState<string>('');
    const profile = useProfile(+params.id);
    const posts = usePosts();
    const like = useLike();
    const userId = params.id;
    const {sendInvite, updateInvite, deleteInvite} = useFriends();
    const isUserProfile = profile.data ? profile.data.isYourProfile : false;


    const isClientInviter = profile.data?.relation ? profile.data.relation.creator !== parseInt(userId) : false;
    const Buttons: ButtonsSelectionData[] = !isUserProfile ? [
        {
            status: null,
            elements: [{icon: 'circle_plus', onClick: () => sendInvite(+userId)}],

        },
        {
            status: 'pending',
            elements: isClientInviter ? [{icon: 'wait', disabled: true}] : [{icon: 'deny', onClick: () => deleteInvite(+userId)}, {icon: 'accept', onClick: () => updateInvite(+userId)}],
        },
        {
            status: 'accepted',
            elements: [{icon: 'remove', onClick: () => deleteInvite(+userId)}],

        }
    ] : [];
    const iconsStack = Buttons.find(b => b.status === (profile.data?.relation ? profile.data.relation.status : null));

    const handleAddContentToProfile = () => {
        setProfilePostContent('');
        posts.addToPersonalProfile.mutate({text: profilePostContent, visible_for: 'public', profileId: +userId});
    };
    const nav = useNavigate();
    return profile.data && <FlexContainer overflowY="auto" gap="0.5rem" direction="column" width="100%" height="97%" backgroundColor="#fd000000">
        <FlexContainer borderRadius="10px" width="100%" height="17vh" backgroundSize={'cover'} backgroundClip="noclip"
            backgroundColor="gray">
        </FlexContainer>
        <FlexContainer boxShadow="1px 2px 2px #00000018" direction="row" width="100%" gap="0.5rem" alignItems="center" padding="0.5rem" height="10vh" backgroundColor="white" borderRadius="10px">
            <UserAvatar borderRadius="20px" avatarUrl={debugAvatar} height="85%" aspectRatio="1/1" />
            <FlexContainer width="25%" height="90%" direction="column">
                <CustomText text={profile.data.full_name} fontSize={"1.2rem"} fontWeight="600" />
                <CustomText text="@WhiteeDev" fontSize={"1rem"} fontWeight="500" color="#000000d2" />
                <CustomText text="Talker CEO" textShadow="5px 2px 2px rgba(0, 0, 0, 0.07)" fontSize={"1.2rem"} fontWeight="600" color="#000000" />
            </FlexContainer>
            <FlexContainer justifyContent="center" alignItems="center" gap="0.5rem" width="20%" height="100%" direction="row">
                <FlexContainer width="45%" height="90%" alignItems="center" justifyContent="center" direction="column">
                </FlexContainer>
                <FlexContainer width="45%" height="90%" alignItems="center" justifyContent="center" direction="column">
                    <CustomText text="Friends" fontSize={"1.2rem"} bottomBorder="2px solid black" />
                    <CustomText text={profile.data.friends ? profile.data.friends.length : 0} fontSize={"1rem"} fontWeight="600" />
                </FlexContainer>
            </FlexContainer>
            <FlexContainer width="19vw" gap="0.8rem" height="100%" justifyContent="center" alignItems="center" direction="row" >
                <CustomText text={profile.data.description} fontSize={"1rem"} fontWeight="600" />
            </FlexContainer>
            {!isUserProfile && <FlexContainer width="10.5vw" gap="0.8rem" height="100%" justifyContent="center" alignItems="center" direction="row" >
                {iconsStack?.elements.map((b, i) => <Button key={b.icon && b.icon + i} {...b} aspectRatio="1/1" backgroundColor={'rgba(0, 0, 0, 0.03)'} iconHeight="35" iconWidth="35" width="auto" height="auto" withoutShadow border="1px solid rgba(0, 0, 0, 0.23)" borderRadius="100px" itemsJustifyPosition='center' itemsAlignPosition="center" />)}
            </FlexContainer>}
        </FlexContainer>
        <FlexContainer width="100%" height="57vh" gap="0.8rem" direction="row" >
            <FlexContainer gap="1rem" width="25%" height="100%" borderRadius="10px" direction="column" >
                <FlexContainer padding="0.5rem" width="100%" height="30%" boxShadow="2px 1px 2px rgba(0, 0, 0, 0.2)" backgroundColor="white" borderRadius="10px" direction="column">
                    <CustomText text="About me" fontSize={"1.2rem"} fontWeight="600" />
                    <FlexContainer gap="0.5rem" justifyContent="center" width="90%" padding="0.5rem" height="14vh" direction="column">
                        <div style={{display: 'inline-flex', gap: '0.5rem', }}>
                            <Icon name="pin_place" />
                            <CustomText text={profile.data.living_place} fontSize={"1.2rem"} />
                        </div>
                        <div style={{display: 'inline-flex', gap: '0.5rem'}}>
                            <Icon name="gender" />
                            <CustomText text={profile.data.gender} fontSize={"1.2rem"} />
                        </div>
                        <div style={{display: 'inline-flex', gap: '0.5rem'}}>
                            <Icon name="global" />
                            <CustomText text={profile.data.birth_date} fontSize={"1.2rem"} />
                        </div>
                    </FlexContainer>
                </FlexContainer>
                <FlexContainer padding="0.5rem" width="100%" height="90%" boxShadow="2px 1px 2px rgba(0, 0, 0, 0.2)" backgroundColor="white" borderRadius="10px" direction="column">
                    <CustomText text="Friends" fontSize={"1.2rem"} fontWeight="600" />
                    {
                        !profile.data.friends && <FlexContainer width="100%" height="100%" justifyContent="center" alignItems="center" direction="column">
                            <Icon name='group' width="40" height="40" />
                            <CustomText textAlign="center" text="User don't have any friends or keep they private" fontSize={"1.1rem"} fontWeight="600" />
                        </FlexContainer>
                    }
                    <div style={{display: 'grid', width: '100%', height: '100%', gridTemplateRows: 'repeat(2,48%)', gap: '5px', gridTemplateColumns: 'repeat(3,32.2%)'}}>
                        {
                            profile.data.friends?.map(friend => <FriendProfile onClick={() => nav(`/profile/${friend.other_user_id}`)} avatarUrl={"data:image/png;base64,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"} name={friend.full_name} />)
                        }
                        {/* <FriendProfile name="Jensen" />
                        <FriendProfile name="John" />
                        <FriendProfile name="Steve" />
                        <FriendProfile name="Jensen" />
                        <FriendProfile name="John" />
                        <FriendProfile name="Steve" /> */}
                    </div>


                </FlexContainer>
            </FlexContainer>
            <FlexContainer width="74%" height="100%" gap="0.5rem" borderRadius="10px" direction="column" alignItems="center">
                {profile.data && ((!profile.data.isYourProfile && profile.data.relation?.status === 'accepted') || (profile.data.isYourProfile)) && <FlexContainer width="100%" height="auto" justifyContent="center" alignItems="flex-start">
                    <ProfileContentCreator onAdd={handleAddContentToProfile} setValue={setProfilePostContent} value={profilePostContent} />
                </FlexContainer>}
                <FlexContainer direction="column" gap="0.8rem" width="90%" alignItems="center" height="46vh" backgroundColor="rgba(255, 255, 255, 0)" borderRadius="10px">
                    {
                        profile.data.content && profile.data.content.map(post => <Post key={post.id} width="95%" backgroundColor="white" height="min-content" text={post.text} authorName={post.full_name} addedAt={post.created_at} topic={post.topic} for={post.visible_for} avatarUrl={debugAvatar} id={post.id} isUserReacted={post.user_reaction} isUserSaved={false} isUserCommented={post.user_comment} likeCount={post.reaction_count} commentsCount={post.comments_count} onReactionAdd={(postid) => like.reactPost.mutate(postid)} onFocus={() => nav(`/post/${post.id}`)} />)
                    }
                    {
                        !profile.data.content && <><Icon name="posts" width="45" height="45" /> <CustomText fontSize={"1.4rem"} fontWeight="600" text="Content is hidden or empty..." /></>
                    }

                </FlexContainer>
            </FlexContainer>

        </FlexContainer>

    </FlexContainer>;
}


interface IProfileContentCreator {
    setValue: (v: string) => void;
    value: string;
    onAdd: () => void;

}
function ProfileContentCreator(props: IProfileContentCreator) {
    return <FlexContainer padding="0.5rem" height="auto" maxHeight="27vh" width="85%" gap="0.5rem" backgroundColor="#d4d4d462" borderRadius="20px" direction="row" alignItems="flex-start">
        <FlexContainer height="100%" aspectRatio="1/1" >
            <UserAvatar avatarUrl={debugAvatar} borderRadius="15px" aspectRatio="1/1" height="5vh" />
        </FlexContainer>
        <FlexContainer overflowY="auto" backgroundColor="white" width="80%" minHeight="5vh" height="auto" maxHeight="35vh" borderRadius="10px" alignItems="flex-start">
            <EditableArea value={props.value} onText={props.setValue} placeholder="What's up? How's going?" fontSize="1.2rem" />
        </FlexContainer>
        <FlexContainer width="5%" height="5vh" alignItems="center">
            <Button onClick={props.onAdd} backgroundColor="#1fb6e4fa" icon="send" iconColor="white" borderRadius="100px" height="auto" withoutShadow iconHeight="25" iconWidth="25" aspectRatio="1/1" itemsAlignPosition="center" />

        </FlexContainer>
    </FlexContainer>;
}




interface FriendProfileProps {
    avatarUrl: string;
    name: string;
    onClick: () => void;
}

function FriendProfile(props: FriendProfileProps) {
    return <FlexContainer
        direction="column"
        width="100%"
        height="100%"
        borderRadius="10px"
        gap="0.2rem"
        justifyContent="center"
        alignItems="center"
        overflowY="hidden"
        overflowX="hidden"
        backgroundColor='rgb(240, 240, 240)'
        cursor="pointer"
        onClick={props.onClick}
    >
        <img src={props.avatarUrl} style={{height: '70%', objectFit: 'cover', aspectRatio: '1/1', imageResolution: 'from-image'}} />
        <div style={{backgroundColor: '#e6e6e6f5', display: 'flex', justifyContent: 'center', alignItems: 'center', whiteSpace: 'pre-line', width: '100%', height: '4.5vh'}}>
            <CustomText text={props.name} fontWeight="600" fontSize={"1.0rem"} textAlign="center" />
        </div>
    </FlexContainer>;
}

