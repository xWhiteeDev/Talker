import type {TPostVisibility} from '../../Types/components/PostData';
import Button from '../Button/Button';
import FlexContainer from '../FlexContainer/FlexContainer';
import Interaction from '../Interactions/Interaction';
import UserContent from '../User/UserContent/UserContent';
import style from './Post.module.css';
import type {PinnedPostResponse} from "../../Types/hooks/Interfaces.ts";


interface PostProps {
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
  isUserPinPost:boolean
  userReactionColor?: string;
  userCommentedColor?: string;
  userSavedColor?: string;
  related_user_name?: string;

  likeCount: number;
  commentsCount: number;
  onReactionAdd(postid: number): void;
  onFocus(id: number): void;
  handlePinPost(post_id:number):Promise<PinnedPostResponse>
  onRelatedUserTagClick?: () => void;
  onUserClick?: () => void;

}


export default function Post(props: PostProps) {
  return (
    <FlexContainer
      position='relative' borderRadius='10px' backgroundColor={props.backgroundColor ?? 'white'} width={props.width} height={'auto'}
      direction='column' shrink={0} minHeight="9rem" maxHeight='20rem' boxShadow='-1px 5px 3px rgba(0, 0, 0, 0.192)'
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
      <FlexContainer width="100%" height="4.5rem" padding="0.2rem" direction="row" alignItems="flex-start" gap="0.4rem">
        <UserContent relatedUser={(props.related_user_name && props.onRelatedUserTagClick) ? {fullName: props.related_user_name, onClick: props.onRelatedUserTagClick} : undefined} visibleFor={props.for} avatar={props.avatarUrl} fullName={props.authorName} contentType='post' createdAt={props.addedAt} onClick={() => props.onUserClick?.()} />
      </FlexContainer>
      <div style={{width: 'auto', height: 'auto', cursor: 'pointer'}} onClick={() => {props.onFocus(props.id);}}>
        {(props.topic &&
          <div className={style.topic}>
            <span>{props.topic}</span>
          </div>
        )}
        <div className={style.content}>
          <span>{props.text}</span>
        </div>
      </div>

      <FlexContainer direction='row' gap={'0.4rem'} padding='0.2rem' >
        <Interaction isInteracted={props.isUserReacted} interactionIcon='heart' interactionColor='#b80d6b' defaultColor='black' iconHeight='25' iconWidth='25' width='auto' height='auto' count={props.likeCount} onAction={() => props.onReactionAdd(props.id)} />
        <Interaction isInteracted={props.isUserCommented} interactionIcon='messages' interactionColor="#5381ca" defaultColor='black' iconHeight='25' iconWidth='25' width='auto' height='auto' count={props.commentsCount} onAction={() => props.onFocus(props.id)} />
        <Interaction isInteracted={props.isUserPinPost} interactionIcon='pin' interactionColor='#a66f00' defaultColor='black' iconHeight='20' iconWidth='20' width='auto' height='auto' onAction={()=>props.handlePinPost(props.id)} />
      </FlexContainer>
    </FlexContainer>
  );
}
