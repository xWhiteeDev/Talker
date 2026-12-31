import {useState} from "react";
import type {NavigateFunction} from "react-router-dom";
import type {
    CalendarEventItem,
    CalendarEventInsertDTO,
    FriendsByBirthday,
    PendingRelation, FavoriteProfileResponse, PinnedPostResponse
} from "../../../../Types/hooks/Interfaces.ts";
import {Birthday} from "../../../../Components/Shortcuts/Birthdays/Birthdays.tsx";
import FlexContainer from "../../../../Components/FlexContainer/FlexContainer.tsx";
import {QuickFriendRequests} from "../../../../Components/Shortcuts/QuickFriendRequests/QuickFriendRequests.tsx";
import Calendar from "../../../../Components/Shortcuts/Calendar/Calendar.tsx";
import {FavoriteProfiles} from "../../../../Components/Shortcuts/FavoriteProfiles/FavoriteProfiles.tsx";
import {PinnedPosts} from "../../../../Components/Shortcuts/PinnedPosts/PinnedPosts.tsx";
import type {CalendarEvents} from "../../../../Types/components/Shortcuts";
import type {ProfileRelation} from "../../../../Types/queries/queries.ts";


type TShortcuts = 'Birthday' | 'FriendRequests' | 'GlobalEvents' | 'FavoriteProfiles' | 'PinnedPosts'

interface ShortcutsProps {
    nav:NavigateFunction;
    calendarEvents:CalendarEvents | undefined;
    calendarAddEvent(payload:CalendarEventInsertDTO):Promise<CalendarEventItem>;
    handleAcceptInvite(id:number):Promise<ProfileRelation>
    handleDeleteInvite(id:number):Promise<ProfileRelation>
    handleUnpinProfile(id:number):Promise<number>
    handleUnpinPost(id:number):Promise<number>

    birthdaysData:FriendsByBirthday[] | undefined;
    favoriteProfilesData: FavoriteProfileResponse[] | undefined;
    pinnedPost:PinnedPostResponse | undefined
    quickFriendRequests:PendingRelation[] | undefined
}

export default function Shortcuts(props:ShortcutsProps) {
    const [visibleShortcut,setShortcutVisible] = useState<TShortcuts | undefined> (undefined)
    const setVisibilityState = (visible:TShortcuts | undefined) => {
        if (visibleShortcut === visible) {
            setShortcutVisible(undefined);
            return;
        }
        setShortcutVisible(visible);
    }

    const handleAcceptFriendRequest = async(id:number) => {
        try {
            const friendId = id;
            if (friendId < 0 || isNaN(friendId)){
                return false
            }
            await props.handleAcceptInvite(friendId);
            return true

        } catch {
            return false
        }

    }
    const handleDeclineFriendRequest = async(id:number) =>{
        try {
            const friendId = id;
            if (friendId < 0 || isNaN(friendId)){
                return false
            }
           await props.handleDeleteInvite(friendId);
            return true
        } catch {
            return false
        }

    }
    const handleAddEvent = async(payload:CalendarEventInsertDTO) =>{
        try {
            await props.calendarAddEvent(payload);
            return true
        } catch {
            return  false;
        }

    }

    return <FlexContainer gap="1vh" width="13vw" height="100%" padding="0.5rem" direction="column" alignItems="center">
        {(visibleShortcut === "Birthday" || visibleShortcut === undefined) && <Birthday nav={props.nav} reload={()=>console.log('test')} onFocus={()=> (props.birthdaysData && props.birthdaysData.length > 0 && setVisibilityState('Birthday')) }
                                                                                         data={props.birthdaysData} isExpanded={visibleShortcut === 'Birthday'} />}
        {(visibleShortcut === 'FriendRequests' || visibleShortcut === undefined) && <QuickFriendRequests onAccept={handleAcceptFriendRequest} onDecline={handleDeclineFriendRequest} nav={props.nav} isExpanded={visibleShortcut === 'FriendRequests'} onFocus={()=>setVisibilityState('FriendRequests')}  data={props.quickFriendRequests}/>}
        {(visibleShortcut === 'GlobalEvents'|| visibleShortcut === undefined ) && <Calendar events={props.calendarEvents}  handleAddEvent={handleAddEvent}  isExpanded={visibleShortcut === 'GlobalEvents'} onFocus={()=>setVisibilityState('GlobalEvents')} /> }
        {(visibleShortcut === 'FavoriteProfiles'|| visibleShortcut === undefined) && <FavoriteProfiles handleUnpin={props.handleUnpinProfile} navigate={props.nav} data={props.favoriteProfilesData} isExpanded={visibleShortcut === 'FavoriteProfiles'} onFocus={()=>setVisibilityState('FavoriteProfiles')} />}
        {(visibleShortcut === 'PinnedPosts'|| visibleShortcut === undefined) && <PinnedPosts navigate={props.nav} handleUnpin={props.handleUnpinPost} data={props.pinnedPost} isExpanded={visibleShortcut === 'PinnedPosts'} onFocus={()=>setVisibilityState('PinnedPosts')} />}
    </FlexContainer>;
}