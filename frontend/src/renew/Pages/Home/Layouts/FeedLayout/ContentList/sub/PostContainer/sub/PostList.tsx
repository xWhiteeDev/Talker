import {useOutletContext} from "react-router-dom";
import Post from "../../../../../../../../Components/Post/Post";
import {debugAvatar} from "../../../../../../../../Assets/debug";
import type {IPost} from "../../../../../../../../../types/components/IPost";
import {useEffect, useState} from "react";
import FlexContainer from "../../../../../../../../Components/FlexContainer/FlexContainer";
import {Icon} from "../../../../../../../../Components/Icon/Icon";
import CustomText from "../../../../../../../../Components/CustomText/CustomText";
import type {IChildOutletContext} from "../types";
import useIntersectionObserver from "../../../../../../../../../hooks/useIntersectionObserver";


export default function PostList() {
    const {latestPosts, beginPosts, addReaction, nav, setReactions, reactions, loadMore} = useOutletContext<IChildOutletContext>();
    const [unified, setUnified] = useState<IPost[]>(beginPosts);

    const callback = async (entities: IntersectionObserverEntry[]) => {
        entities.forEach(async (e) => {
            if (e.isIntersecting) {
                if (!beginPosts) {
                    return;
                }
                try {
                    let result;
                    if (!latestPosts) {
                        result = await loadMore(beginPosts[beginPosts.length - 1].id);
                    } else {
                        result = await loadMore(latestPosts[latestPosts.length - 1].id);
                    }
                    if (!result) {
                        setIsListEmpty(true);
                    }
                } catch (error) {
                    console.error(error);
                }

            }
        });
    };
    const {observerReference, scrollReference, setIsListEmpty, isNextListEmpty} = useIntersectionObserver(callback, {threshold: 0.9});
    useEffect(() => {
        setUnified((prev) => {
            if (!prev) {
                return beginPosts ?? [];
            }
            if (latestPosts) {
                return [...prev, ...latestPosts];
            }
            return prev;
        });
    }, [latestPosts]);
    return <FlexContainer width="100%" height="100%" direction="column" overflowY="auto" ref={scrollReference}>
        {unified && unified.map((p: IPost) => {
            const r = reactions[p.id];
            return (<Post
                key={p.id}
                width="100%"
                height="auto"
                authorName={p.fullName}
                text={p.text}
                addedAt={p.created_at}
                for={p.visible_for}
                avatarUrl={debugAvatar}
                id={p.id}
                topic={p.topic}
                isUserCommented={Boolean(p.userComment)}
                isUserSaved={Boolean(p.userSaved)}
                isUserReacted={r ? r.isReacting : Boolean(p.userReaction)}
                likeCount={r ? r.reactionCount : p.reactionCount}
                commentsCount={p.commentsCount}
                onReactionAdd={async () => {
                    try {
                        const result = await addReaction(p.id);
                        if (result) setReactions((prev: []) => ({...prev, [p.id]: result}));
                        return result;
                    } catch (error) {
                        console.error(error);
                        return undefined;
                    }
                }}
                onFocus={() => nav(`/post/${p.id}`)}
            />);
        })}
        {(!unified || unified.length == 0) && <FlexContainer width="100%" height="100%" alignItems="center" justifyContent="center" direction="column">
            <Icon name="posts" width="128" height="128" />
            <CustomText text="No content" fontSize="1.7rem" fontWeight="600" />
        </FlexContainer>}
        {(!isNextListEmpty && unified && unified.length > 5) && <div ref={observerReference}></div>}
        {isNextListEmpty && <FlexContainer width="100%" height="auto" alignItems="center" justifyContent="center">
            <Icon name="posts" width="50" height="50" />
            <CustomText text="Unable to load more posts." fontSize="1.2rem" fontWeight="600" />
        </FlexContainer>}
    </FlexContainer>;

}
