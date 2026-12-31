import {useNavigate, useParams} from "react-router-dom";
import CustomText from "../../Components/CustomText/CustomText";
import FlexContainer from "../../Components/FlexContainer/FlexContainer";
import {useState} from "react";
import {useLike} from "../../Hooks/useLike";
import useProfile from "../../Hooks/useProfile";
import {usePosts} from "../../Hooks/usePosts";
import useIntersectionObserver from "../../Hooks/useIntersectionObserver";
import {type PostsPage, type PostData} from "../../Types/components/PostData";
import Background from "./Components/Background";
import Header from "./Components/Header";
import AboutUser from "./Components/AboutUser";
import UserFriends from "./Components/UserFriends";
import {ProfileContentCreator} from "./Components/ProfileContentCreator";
import ProfilePostList from "./Components/ProfilePostList";
import useFriends from "../../Hooks/useFriends";




export default function Profile() {
    const params = useParams();
    const userId = Number(params.id)
    const [profilePostContent, setProfilePostContent] = useState<string | undefined>(undefined);
    const {friends, info, header,addToFavorites} = useProfile(userId);
    const like = useLike();
    const postManager = usePosts();
    const nav = useNavigate();

    const [observerExecutorReference, setObserverExecutorReference] = useState<HTMLDivElement | null>(null);

    const friendsManager = useFriends();
    const postsQuery = useIntersectionObserver<PostsPage, PostData[]>(observerExecutorReference, {
        initialPageParam: {next_cursor: null, profileId: +userId},
        queryKey: ['profile', +userId, 'posts'],
        infiniteQueryFn: postManager.loadPersonalDynamically,
        getNextPageParam: (lastPage) => {
            if (lastPage.next_cursor === null) return undefined;
            return {next_cursor: lastPage.next_cursor, profileId: +userId};
        }, transformData: (data) => data.pages.flatMap(p => p.posts ?? [])
    });
    if (!userId) return;

    const isUserProfile = !!(info.data && info.data.isClientProfile);

    const canPostCreatorBeVisible = isUserProfile ? true : (info.data && info.data.relation ? info.data.relation.status === 'accepted' : false);

    const handleAddContentToProfile = () => {
        if (!profilePostContent) return;
        postManager.addToPersonalProfile.mutate({text: profilePostContent, visible_for: 'public', profile_id: +userId}, {onSuccess: () => {setProfilePostContent(undefined);}});
    };
    const isProfileReadyToShow = (header.data && info.data )
    return isProfileReadyToShow && <FlexContainer overflowY="auto" gap="0.5rem" direction="column" width="100%" height="97%" backgroundColor="#fd000000">
        <Background url={header.data.profile_background} />
        <Header handleAddToFavoriteProfile={async()=> {
            return await addToFavorites.mutateAsync(+userId)
        }} isClientProfile={isUserProfile} relationStatus={info.data?.relation ? info.data.relation.status : null} isClientInviter={info.data &&  info.data.relation ? info.data.relation.user_id !== +userId : false} avatar={header.data.avatar} fullName={header.data ? header.data.full_name : '[FAILED_TO_FETCH_FULL_NAME]'} username={`@${header.data.username}`} isVerified={true} profileType={"Public person"} handleAdd={() => friendsManager.sendInvite.mutate(+userId)} handleRemove={() => friendsManager.deleteInvite.mutate(+userId)} handleEdit={() => console.log('In progress...')} handleAccept={() => friendsManager.acceptInvite.mutate(+userId)} />
        <FlexContainer  width="100%" height="47rem" gap="0.8rem" direction="row" >

            <FlexContainer gap="1rem" width="25%" height="100%" borderRadius="10px" direction="column" >
                <FlexContainer padding="0.5rem" width="100%" height="10rem" boxShadow="2px 1px 2px rgba(0, 0, 0, 0.2)" backgroundColor="white" borderRadius="10px" direction="column">
                    <CustomText text="About me" fontSize={"1.2rem"} fontWeight="600" />
                    <AboutUser birthday={info.data.birthday} livingPlace={info.data.living_place} gender={info.data?.gender}  />
                </FlexContainer>
                <UserFriends friends={friends.data} navigate={nav} />
            </FlexContainer>
            <FlexContainer width="74%" height="100%" gap="0.5rem" borderRadius="10px" direction="column" alignItems="center">
                {canPostCreatorBeVisible && <FlexContainer width="100%" height="auto" justifyContent="center" alignItems="flex-start">
                    <ProfileContentCreator userAvatar={header.data.avatar} shouldReset={profilePostContent == undefined} onAdd={handleAddContentToProfile} setValue={setProfilePostContent} value={profilePostContent ?? ''} />
                </FlexContainer>}
                <ProfilePostList
                    posts={postsQuery.query.data}
                    hasNextPage={postsQuery.query.hasNextPage}
                    likeFunction={like.reactPost.mutate}
                    navigate={nav}
                    setExecutorReference={setObserverExecutorReference}
                    handlePinPost={postManager.addToPinned.mutateAsync}
                />
            </FlexContainer>

        </FlexContainer>

    </FlexContainer>;
}


