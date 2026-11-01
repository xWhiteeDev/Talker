import {useState} from 'react';
import type {TPostVisibility} from '../../../types/components/IPost';
import Button from '../Button/Button';
import CustomText from '../CustomText/CustomText';
import FlexContainer from '../FlexContainer/FlexContainer';
import type {IconName} from '../Icon';
import {Icon} from '../Icon/Icon';
import UserAvatar from '../User/UserAvatar/UserAvatar';
import style from './Post.module.css';
import type {IModifiedReactionState} from '../../../types/components/hooks/Interfaces';


interface IPostProps {
  backgroundColor?: string;
  width: string;
  height: string;
  text: string;
  topic: string;
  authorName: string;
  addedAt: string;
  for: TPostVisibility;
  avatarUrl: string;
  id: number;
  isUserReacted: boolean;
  isUserSaved: boolean;
  isUserCommented: boolean;
  userReactionColor?: string;
  userCommentedColor?: string;
  userSavedColor?: string;

  likeCount: number;
  commentsCount: number;
  onReactionAdd(postid: number): Promise<IModifiedReactionState | undefined>;
  onFocus(id: number): void;
}

const visibilityIcons: Record<TPostVisibility, IconName> = {
  public: 'global',
  friends: 'users',
  private: 'locked',
} as const;

export default function Post(props: IPostProps) {
  const getUserReactionColor = () => isReacting ? (props.userReactionColor ?? '#b80d6b') : '#000000';
  const getUserCommentColor = () => props.isUserCommented ? (props.userCommentedColor ?? "#365c99") : '#000000';
  const getUserSavedColor = () => props.isUserSaved ? (props.userSavedColor ?? '#a66f00') : 'gray';
  const [isReacting, setIsReacting] = useState<boolean>(props.isUserReacted);
  const [reactionCount, setReactionCount] = useState<number>(props.likeCount);

  return (
    <div
      className={style.container}
      style={{position: 'relative', borderBottom: '1px solid gray', backgroundColor: props.backgroundColor, width: props.width, height: props.height}}

    >
      <div className={style.optionsContainer}>
        <Button
          width="auto"
          height="auto"
          text="..."
          fontWeight="600"
          fontSize="1.2rem"
          color="black"
          withoutShadow
          backgroundColor="#ff000000"
        />
      </div>
      <FlexContainer width="100%" height="7vh" padding="0.2rem" direction="row" alignItems="center" gap="0.4rem">
        <UserAvatar isRounded avatarUrl={props.avatarUrl} height="5vh" aspectRatio="1/1" />

        <FlexContainer width="25%" height="100%" direction="column" justifyContent="center">
          <CustomText text={props.authorName} color="black" fontWeight="600" fontSize="1rem" />
          <FlexContainer width="100%" height="auto" direction="row" gap="0.3rem">
            <CustomText text={props.addedAt} color="black" fontWeight="600" fontSize="0.9rem" />
            <Icon name={visibilityIcons[props.for]} width="30" aspectRatio="1/1" />
          </FlexContainer>
        </FlexContainer>
      </FlexContainer>
      <div style={{width: 'auto', height: 'auto',cursor:'pointer'}} onClick={() => {props.onFocus(props.id);}}>
        {(props.topic &&
          <div className={style.topic}>
            <span>{props.topic}</span>
          </div>
        )}
        <div className={style.content}>
          <span>{props.text}</span>
        </div>
      </div>

      <div className={style.interactions}>
        <div>
          <Button icon="heart" iconColor={getUserReactionColor()} iconWidth="25" iconHeight='50' backgroundColor="#dd057100" borderRadius='50px' withoutShadow iconAspectRatio="1/1" onClick={async () => {
            const callback = await props.onReactionAdd(props.id);
            if (!callback) return;
            setIsReacting(callback.isReacting);
            setReactionCount(callback.reactionCount);
          }} />
          <CustomText text={reactionCount ?? "0"} color="black" fontWeight="600" />
        </div>
        <div>
          <Button icon="messages" iconWidth="25" iconColor={getUserCommentColor()} onClick={() => props.onFocus(props.id)} iconHeight='50' backgroundColor="#0000" withoutShadow iconAspectRatio="1/1" />
          <CustomText text={props.commentsCount ?? "0"} color="black" fontWeight="600" />
        </div>
        <div>
          <Button icon="saved" iconColor={getUserSavedColor()} iconWidth="25" iconHeight='50' backgroundColor="#0000" withoutShadow iconAspectRatio="1/1" />
        </div>
      </div>
    </div>
  );
}
