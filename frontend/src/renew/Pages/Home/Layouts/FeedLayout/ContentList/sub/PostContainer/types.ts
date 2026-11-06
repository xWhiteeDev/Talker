import type {To} from "react-router-dom";
import type {IModifiedReactionState} from "../../../../../../../../types/components/hooks/Interfaces";
import type {IPost} from "../../../../../../../../types/components/IPost";

export interface IChildOutletContext {
    posts: IPost[];
    addReaction: (postId: number, abortSignal?: AbortSignal | undefined) => Promise<IModifiedReactionState | undefined>;
    changeState: (postId: number, key: keyof IPost, value: unknown) => void;
    loadMore: (lastPostId: number) => Promise<boolean>;
    nav(to: To): void;
    isLoading: boolean;
    beginPosts: IPost[];
    latestPosts: IPost[];
    observerReference: React.Ref<HTMLDivElement> | undefined;
    scrollReference: React.RefObject<HTMLDivElement | null> | undefined;
    isNextListEmpty: boolean;
    setReactions: React.Dispatch<React.SetStateAction<Record<number, IModifiedReactionState>>>;
    reactions: Record<number, IModifiedReactionState>;
}
