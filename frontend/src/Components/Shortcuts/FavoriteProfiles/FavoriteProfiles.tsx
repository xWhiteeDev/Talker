import type {FavoriteProfileProps} from "./types.ts";
import Window from "../../Window/Window.tsx";
import FlexContainer from "../../FlexContainer/FlexContainer.tsx";
import CustomText from "../../CustomText/CustomText.tsx";
import UserAvatar from "../../User/UserAvatar/UserAvatar.tsx";
import Button from "../../Button/Button.tsx";
import {Icon} from "../../Icon/Icon.tsx";
import type {NavigateFunction} from "react-router-dom";

export  function FavoriteProfiles(props:FavoriteProfileProps) {
    return (
        <Window withShadow={true} barColor={'rgba(81, 171, 102, 0.7)'} onClick={props.onFocus} icon="clock" flexDirection="column" display="flex" description="Favorite profiles" width={"90%"} backgroundColor="white" minHeight={"26vh"} height={'26vh'} maxHeight={"26vh"}>
            <FlexContainer overflowY={'auto'} width="auto" height="95%" alignItems="center" justifyContent="flex-start" direction={'column'} >
               {(props.data && props.data.length > 0) && props.data.map((ev,i)=><FavoriteProfileMember handleUnpin={props.handleUnpin} key={i} navigate={props.navigate} favoriteUserFullName={ev.favorite_user_full_name} favoriteUserId={ev.favorite_user_id} favoriteUserAvatar={ev.favorite_user_avatar} />)}
                {
                    (!props.data || props.data.length === 0) && <FlexContainer direction={'column'} justifyContent={'center'} alignItems={'center'} width={'100%'} height={'100%'} >
                        <Icon name={'clock'} width={'55'} height={'55'}/>
                        <CustomText text={'No favorite profiles here... yet'} fontSize={'1rem'} fontWeight={'600'}/>
                    </FlexContainer>
                }

            </FlexContainer>
        </Window>
    )
}


interface FavoriteProfileMemberProps {
    favoriteUserFullName:string;
    favoriteUserId:number;
    favoriteUserAvatar:string;
    navigate:NavigateFunction;
    handleUnpin(id:number):Promise<number>
}
export function FavoriteProfileMember(props:FavoriteProfileMemberProps) {
    return (
        <FlexContainer borderBottom={'1px solid gray'} shrink={0} gap={'0.1rem'} width={'100%'} direction={'row'}  height={'17%'} backgroundColor={'rgb(0 0 0 / 0.02)'} alignItems={'center'}>
            <UserAvatar avatarUrl={props.favoriteUserAvatar} height={'3vh'} aspectRatio={'1/1'} margin={'0.2rem'} borderRadius={'10px'}/>
            <FlexContainer alignItems={'center'} justifyContent={'center'} direction={'column'} width={'40%'} height={'100%'} >
                <CustomText fontWeight={'600'} fontSize={'1.1rem'} text={props.favoriteUserFullName}/>
            </FlexContainer>
            <FlexContainer width={'30%'}   justifyContent={'flex-end'} >
                <Button withoutShadow onClick={()=> props.navigate(`/profile/${props.favoriteUserId}`)} iconHeight={'24'} iconWidth={'24'}  icon={'circle_up'} aspectRatio={'1/1'} borderRadius={'50px'} itemsJustifyPosition={'center'} backgroundColor={'rgb(0 0 0 / 0)'} itemsAlignPosition={'center'}/>
            </FlexContainer>
            <FlexContainer height={'100%'} width={'max-content'} padding={'0.4rem'} justifyContent={'center'} alignItems={'center'} backgroundColor={'rgb(246 8 8 / 0.53)'}>
                <Icon hoverable name={'unpin'} width={'16'} height={'16'} onClick={async()=>await props.handleUnpin(props.favoriteUserId)} />
            </FlexContainer>
        </FlexContainer>
    )
}
