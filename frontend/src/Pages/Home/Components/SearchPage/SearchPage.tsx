import {useNavigate, useParams} from "react-router-dom";
import FlexContainer from "../../../../Components/FlexContainer/FlexContainer";
import CustomText from "../../../../Components/CustomText/CustomText";
import UserAvatar from "../../../../Components/User/UserAvatar/UserAvatar";
import {Icon} from "../../../../Components/Icon/Icon";
import {debugAvatar} from "../../../../Assets/debug";
import {useSearch} from "../../../../Hooks/useSearch";
import type {SearchResult} from "../../../../Types/components/Search";

export default function SearchPage() {
    const {query} = useParams();
    const nav = useNavigate();
    const search = useSearch(query);

    return <FlexContainer width="100%" height="100%" direction="column" alignItems="center" overflowY="auto" padding="1rem" gap="0.6rem">
        <CustomText text={`Search results for "${query ?? ''}"`} fontSize="1.4rem" fontWeight="600" />
        {search.isPending && <CustomText text="Searching..." fontSize="1.1rem" />}
        {search.isError && <CustomText text="Search failed, try again later." fontSize="1.1rem" fontWeight="600" />}
        {search.data && search.data.length === 0 && <FlexContainer width="100%" height="auto" direction="row" gap="0.8vh" justifyContent="center" alignItems="center">
            <Icon name="sad" width="45" height="45" />
            <CustomText text="No users found" fontWeight="600" fontSize="1.1rem" />
        </FlexContainer>}
        {search.data && search.data.map((result) => <SearchResultItem key={result.id} {...result} onClick={() => nav(`/profile/${result.id}`)} />)}
    </FlexContainer>;
}

function SearchResultItem(props: SearchResult & {onClick: () => void}) {
    return <FlexContainer width="95%" height="8vh" alignItems="center" backgroundColor="#e6e5e5" borderRadius="10px" padding="0.4rem" gap="0.8rem" direction="row" onClick={props.onClick}>
        <UserAvatar isRounded avatarUrl={props.avatar || debugAvatar} height="90%" aspectRatio="1/1" />
        <FlexContainer width="auto" justifyContent="center" height="100%" direction="column">
            <CustomText text={props.full_name} fontSize="1.1rem" fontWeight="600" />
            <CustomText text={props.type} fontSize="0.8rem" fontWeight="400" />
        </FlexContainer>
    </FlexContainer>;
}
