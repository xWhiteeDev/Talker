import type {CalendarLabelProps} from "./types.ts";
import CustomText from "../../../../CustomText/CustomText.tsx";
import Window from "../../../../Window/Window.tsx";
import FlexContainer from "../../../../FlexContainer/FlexContainer.tsx";
import UserAvatar from "../../../../User/UserAvatar/UserAvatar.tsx";

export function CalendarLabel( props:CalendarLabelProps) {
    return (
        <Window display={'flex'} zIndex={1} withShadow={true} flexDirection={'column'} alignItems={'flex-start'}
                icon={'events'} barColor={'rgb(228 12 12 / 0.59)'} description={'Event'}
                position={'relative'} borderRadius={'7px'} boxShadow={'1px 2px 4px 1px black'}
                width={'10rem'} height={'7rem'} backgroundColor={'rgb(255 255 255 / 0.86)'}  backdropFilter={'blur(2px)'}>
            <FlexContainer width={'100%'} height={'75%'} direction={'column'} justifyContent={'flex-start'} alignItems={'center'}>
                <FlexContainer  padding={'0.2rem'} direction={'column'} width={'100%'} height={'auto'}>
                        <FlexContainer direction={'row'}>
                            <UserAvatar avatarUrl={props.avatar} width={'2.5rem'} borderRadius={'10px'} aspectRatio={'1/1'}/>
                            <CustomText fontSize={'1.4rem'} padding={'0.2rem'} text={`${props.day}`} textAlign={'center'} width={'70%'} fontWeight={'600'}/>
                        </FlexContainer>
                        <CustomText  fontWeight={'600'} text={props.created_by_name} fontSize={'0.7rem'} width={'100%'} height={'auto'} textAlign={'start'} />
                </FlexContainer>
                <CustomText text={props.name} fontSize={'0.8rem'} fontWeight={'600'} width={'100%'}/>
            </FlexContainer>
        </Window>
    )
}