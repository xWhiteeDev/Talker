import {debugAvatar} from "../../../Assets/debug";
import Button from "../../../Components/Button/Button";
import EditableArea from "../../../Components/EditableArea/EditableArea";
import FlexContainer from "../../../Components/FlexContainer/FlexContainer";
import UserAvatar from "../../../Components/User/UserAvatar/UserAvatar";






interface IProfileContentCreator {
    setValue: (v: string) => void;
    value: string;
    onAdd: () => void;
    shouldReset?: boolean;

}
export function ProfileContentCreator(props: IProfileContentCreator) {
    return <FlexContainer padding="0.5rem" height="auto" maxHeight="27vh" width="85%" gap="0.5rem" backgroundColor="#d4d4d462" borderRadius="20px" direction="row" alignItems="flex-start">
        <FlexContainer height="100%" aspectRatio="1/1" >
            <UserAvatar avatarUrl={debugAvatar} borderRadius="15px" aspectRatio="1/1" height="5vh" />
        </FlexContainer>
        <FlexContainer overflowY="auto" backgroundColor="white" width="80%" minHeight="5vh" height="auto" maxHeight="35vh" borderRadius="10px" alignItems="flex-start">
            <EditableArea shouldReset={props.shouldReset} value={props.value} onText={props.setValue} placeholder="What's up buddy!" fontSize="1.2rem" />
        </FlexContainer>
        <FlexContainer width="5%" height="5vh" alignItems="center">
            <Button onClick={props.onAdd} backgroundColor="#1fb6e4fa" icon="send" iconColor="white" borderRadius="100px" height="auto" withoutShadow iconHeight="25" iconWidth="25" aspectRatio="1/1" itemsAlignPosition="center" />

        </FlexContainer>
    </FlexContainer>;
}

