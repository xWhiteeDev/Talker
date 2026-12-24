import {useNavigate, useParams} from "react-router-dom";
import FlexContainer from "../../../../Components/FlexContainer/FlexContainer";
import CustomText from "../../../../Components/CustomText/CustomText";
import UserAvatar from "../../../../Components/User/UserAvatar/UserAvatar";
import {Icon} from "../../../../Components/Icon/Icon";
import {debugAvatar} from "../../../../Assets/debug";
import {useSearch} from "../../../../Hooks/useSearch";
import type {SearchResult} from "../../../../Types/components/Search";
import Button from "../../../../Components/Button/Button";

export default function SearchPage() {
    const {query} = useParams();
    const nav = useNavigate();
    const search = useSearch(query);

    return <FlexContainer width="100%" height="95%" direction="column" alignItems="center" overflowY="auto" padding="1rem" gap="0.6rem">
        <CustomText text={`Search results for "${query ?? ''}"`} fontSize="1.4rem" fontWeight="600" />
        {search.isPending && <CustomText text="Searching..." fontSize="1.1rem" />}
        {search.isError && <CustomText text="Search failed, try again later." fontSize="1.1rem" fontWeight="600" />}
        {search.data && search.data.length === 0 && <FlexContainer width="100%" height="auto" direction="row" gap="0.6rem" justifyContent="center" alignItems="center">
            <Icon name="sad" width="45" height="45" />
            <CustomText text="No users found" fontWeight="600" fontSize="1.1rem" />
        </FlexContainer>}
        {search.data && search.data.map((result) => <SearchResultItem key={result.id} {...result} onClick={() => nav(`/profile/${result.id}`)} />)}
    </FlexContainer>;
}

function SearchResultItem(props: SearchResult & {onClick: () => void;}) {
    return <FlexContainer position="relative" width="70%" height="5rem" alignItems="center" backgroundColor="#ffffff" borderRadius="10px" padding="0.4rem" gap="0.8rem" direction="row" >
        <UserAvatar borderRadius="15px" avatarUrl={props.avatar || debugAvatar} height="3.5rem" aspectRatio="1/1" />
        <FlexContainer width="auto" justifyContent="center" height="100%" direction="column">
            <CustomText text={props.full_name} fontSize="1.1rem" fontWeight="600" />
            <CustomText text={props.type} fontSize="0.8rem" fontWeight="400" />
        </FlexContainer>
        <FlexContainer position="absolute" right="4%" height="100%" width="5vw" justifyContent="center" alignItems="center">
            <Button onClick={props.onClick} backgroundColor="rgba(0, 0, 0, 0.04)" border="1px solid rgba(0, 0, 0, 0.21)" icon="circle_up" withoutShadow textAlign="center" itemsAlignPosition="center" iconHeight="28" height="min-content" width="min-content" aspectRatio="1/1" iconWidth="28" borderRadius="100px" />

        </FlexContainer>
    </FlexContainer>;
}
