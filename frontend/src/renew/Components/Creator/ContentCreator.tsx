
import {useEffect, useState} from 'react';
import CustomText from '../CustomText/CustomText';
import EditableArea from '../EditableArea/EditableArea';
import FlexContainer from '../FlexContainer/FlexContainer';
import UserAvatar from '../User/UserAvatar/UserAvatar';
import Button from '../Button/Button';
import type {IContentCreatorProps} from './types';
import CreatorOptionBar from './sub/CreatorOptionBar';



export default function ContentCreator(props: IContentCreatorProps) {
    const [topic, setTopic] = useState<string | undefined>(undefined);

    const [commentText, setCommentText] = useState<string | undefined>(undefined);
    return (
        <FlexContainer boxShadow={props.boxShadow} gap={props.gap} padding='0.2rem' alignItems='flex-start' minHeight={props.minHeight} maxHeight={props.maxHeight} height={props.height} width={props.width} backgroundColor={props.backgroundColor} borderRadius={props.borderRadius} direction='column'>
            <FlexContainer width='auto' height='auto' direction='row' gap='0.2rem' padding='0.1rem'>
                {props.avatar && <UserAvatar avatarUrl={props.avatar} isRounded height='5vh' aspectRatio='1/1' />}
                <FlexContainer width='30%' height='100%' direction='column' justifyContent='center'>
                    {props.withBookmark && <CustomText width='min-content' fontWeight='600' borderRadius='60px' padding='0.3rem' backgroundColor={props.bookmarkColor} text={props.bookmarkText} fontSize='1rem' color="white" />}
                    <CustomText text={props.fullName} fontSize='1rem' color='black' fontWeight='600' />
                </FlexContainer>
            </FlexContainer>
            {
                props.contentType === 'post' && props.topic &&
                <FlexContainer position='relative' width='100%' height='auto' minHeight='6vh' alignItems='center' justifyContent='flex-start' padding='0.1rem' >
                    <EditableArea onInput={setTopic} width="100%" fontWeight="600" fontSize={"1.5rem"} height="auto" maxHeight="25vh" placeholder={props.topic} icon={props.placeholderIco}  />
                </FlexContainer>
            }
            {((props.contentType === 'post' && topic || (props.contentType === 'comment')) && <FlexContainer width='100%' height='auto' alignItems='center' justifyContent='flex-start' padding='0.2rem' >
                <EditableArea onInput={setCommentText} width="100%" height="auto" maxHeight="25vh" placeholder={props.placeholder} fontSize={"1.3rem"} />
            </FlexContainer>)}

            {(commentText && ((props.topic && topic) || !props.topic)) && <FlexContainer alignItems='center' gap='0.5rem' width='100%' height='45%'>
                <CustomText text={`${commentText.length} / 100`} fontSize="0.9rem" fontWeight="600" />
                <CreatorOptionBar gap='0.4rem' icons={props.icons} width={'auto'} height={'auto'} />
                <Button
                    text={props.buttonText}
                    withoutShadow
                    fontSize="1rem"
                    backgroundColor="white"
                    border="1px solid gray"
                    fontWeight="600"
                    borderRadius="15px"
                    padding="0.4rem"
                    onClick={() => props.onClick?.(commentText, topic)}
                    disabled={commentText.trim().length > 100}
                />
            </FlexContainer>
            }

        </FlexContainer>
    );
}
