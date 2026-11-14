
import CustomText from '../CustomText/CustomText';
import EditableArea from '../EditableArea/EditableArea';
import FlexContainer from '../FlexContainer/FlexContainer';
import UserAvatar from '../User/UserAvatar/UserAvatar';
import Button from '../Button/Button';
import type {ContentCreatorProps} from './types';
import CreatorOptionBar from './sub/CreatorOptionBar';



export default function ContentCreator(props: ContentCreatorProps) {
    return (
        <FlexContainer boxShadow={props.boxShadow} gap={props.gap} padding='0.2rem' alignItems='center' minHeight={props.minHeight} maxHeight={props.maxHeight} height={props.height} width={props.width} backgroundColor={props.backgroundColor} borderRadius={props.borderRadius} direction='row'>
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
                    <EditableArea cleanValue={props.topicText === ''} value={props.topicText} onInput={(v: string) => {
                        props.setTopic?.(v);
                    }} width="100%" fontWeight="600" fontSize={"1.5rem"} height="auto" maxHeight="25vh" placeholder={props.topic} icon={props.placeholderIco} />
                </FlexContainer>
            }
            {((props.contentType === 'post' && props.topicText || (props.contentType === 'comment')) && <FlexContainer width='100%' height='auto' alignItems='center' justifyContent='flex-start' padding='0.2rem' >
                <EditableArea cleanValue={props.contentText === undefined} value={props.contentText} onInput={(v: string) => props.setContentText?.(v)} width="100%" height="auto" maxHeight="25vh" placeholder={props.placeholder} fontSize={"1.3rem"} />
            </FlexContainer>)}

            {(props.contentText && ((props.topic && props.topicText) || !props.topic)) && <FlexContainer textOverflow='clip' alignItems='center' justifyContent='center' gap='0.5rem'  width='30vw' height='45%'>
                <CustomText  text={`${props.contentText.length} / 50`} fontSize="0.9rem" fontWeight="600" />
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
                    onClick={() => props.onClick?.()}
                    disabled={props.contentText.trim().length > 100}
                />
            </FlexContainer>
            }

        </FlexContainer>
    );
}
