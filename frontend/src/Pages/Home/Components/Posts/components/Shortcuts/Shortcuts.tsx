import FlexContainer from "../../../../../../Components/FlexContainer/FlexContainer.tsx";
import Birthday from "./components/Birthday.tsx";
import FriendsRequests from "./components/FriendsRequests.tsx";
import GlobalEvents from "./components/GlobalEvents.tsx";
import FavoriteProfiles from "./components/FavoriteProfiles.tsx";
import PinnedPosts from "./components/PinnedPosts.tsx";
import {useShortcuts} from "../../../../../../Hooks/useShortcuts.tsx";
import {useState} from "react";
import type {NavigateFunction} from "react-router-dom";
import useFriends from "../../../../../../Hooks/useFriends.tsx";


type TShortcuts = 'Birthday' | 'FriendRequests' | 'GlobalEvents' | 'FavoriteProfiles' | 'PinnedPosts'

interface ShortcutsProps {
    nav:NavigateFunction;
}

export default function Shortcuts(props:ShortcutsProps) {
    const {shortcuts} = useShortcuts();
    const friends = useFriends()
    const [visibleShortcut,setShortcutVisible] = useState<TShortcuts | undefined> (undefined)
    const setVisibilityState = (visible:TShortcuts | undefined) => {
        if (visibleShortcut === visible) {
            setShortcutVisible(undefined);
            return;
        }
        setShortcutVisible(visible);
    }

    const handleAcceptFriendRequest= (id:number) => {
        const friendId = id;
        if (friendId < 0 || isNaN(friendId)){
            return false
        }
        friends.acceptInvite.mutate(friendId);
        return true
    }
    const handleDeclineFriendRequest= (id:number) =>{
        const friendId = id;
        if (friendId < 0 || isNaN(friendId)){
            return false
        }
        friends.deleteInvite.mutate(friendId);
        return true;
    }


    return <FlexContainer gap="1vh" width="100%" height="100%" padding="0.5rem" direction="column" alignItems="center">
        {(visibleShortcut === "Birthday" || visibleShortcut === undefined) && <Birthday nav={props.nav} reload={()=>console.log('test')} onFocus={()=> (shortcuts.data && shortcuts.data.birthdays.length > 0 && setVisibilityState('Birthday')) }
                                                                                         data={shortcuts.data?.birthdays} isExpanded={visibleShortcut === 'Birthday'} />}
        {(visibleShortcut === 'FriendRequests' || visibleShortcut === undefined) && <FriendsRequests onAccept={handleAcceptFriendRequest} onDecline={handleDeclineFriendRequest} nav={props.nav} isExpanded={visibleShortcut === 'FriendRequests'} onFocus={()=>setVisibilityState('FriendRequests')}  data={shortcuts.data?.requests}/>}
        {(visibleShortcut === 'GlobalEvents'|| visibleShortcut === undefined )&& <GlobalEvents isExpanded={visibleShortcut === 'GlobalEvents'} onFocus={()=>setVisibilityState('GlobalEvents')} /> }
        {(visibleShortcut === 'FavoriteProfiles'|| visibleShortcut === undefined) && <FavoriteProfiles isExpanded={visibleShortcut === 'FavoriteProfiles'} onFocus={()=>setVisibilityState('FavoriteProfiles')} />}
        {(visibleShortcut === 'PinnedPosts'|| visibleShortcut === undefined) &&  <PinnedPosts isExpanded={visibleShortcut === 'PinnedPosts'} onFocus={()=>setVisibilityState('PinnedPosts')} />}
    </FlexContainer>;
}