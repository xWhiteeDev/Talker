import {useState} from "react";
import Button from "../../../../Components/Button/Button";
import FlexContainer from "../../../../Components/FlexContainer/FlexContainer";
import UserAvatar from "../../../../Components/User/UserAvatar/UserAvatar";
import Interaction from "../../../../Components/Interactions/Interaction";
import CustomText from "../../../../Components/CustomText/CustomText";
import {usePosts, type PostInsertDTO} from "../../../../Hooks/usePosts";
import {Icon} from "../../../../Components/Icon/Icon";
import {POST_TEXT_MAX_LENGTH, POST_TOPIC_MAX_LENGTH} from "../../../../Configurations/activity.config";
import EditableArea from "../../../../Components/EditableArea/EditableArea";

interface PostCreatorProps {
    visiblityController: (state: boolean) => void;
}

export default function PostCreator(props: PostCreatorProps) {
    const [topic, setTopic] = useState<string | undefined>(undefined);
    const [content, setContent] = useState<string | undefined>(undefined);
    const [visibility, setVisibility] = useState<string>('Public');
    const posts = usePosts();

    const isTooLong = (content?.trim().length ?? 0) > POST_TEXT_MAX_LENGTH || (topic?.trim().length ?? 0) > POST_TOPIC_MAX_LENGTH;

    const handleAddPost = () => {
        if (!content || isTooLong) {
            console.error('Failed to handle add post');
            return;
        }
        const payload: PostInsertDTO = {
            topic, text: content, visible_for: visibility.toLowerCase()
        };
        posts.add.mutate(payload, {onSuccess: () => props.visiblityController(false)});
    };

    return <FlexContainer gap="0.5vh" borderRadius="10px" width="30%" min-height="35vh" height="auto" maxHeight="55vh" boxShadow="1px 2px 2px #0005" backgroundColor="#f3f0f0" direction="column">
        <FlexContainer width="100%" height="auto" direction="row" alignItems="center">
            <UserAvatar borderRadius="15px" height="7vh" margin="0.4rem" aspectRatio="1/1" avatarUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5wGIiW-L74Irgz9Bp81Vm4jEW8r4Nb7vLOLxFfHf_MA&s=10" isRounded />

        </FlexContainer>
        <FlexContainer width="100%" padding="0.1rem" maxHeight="6vh" borderTop="1px solid gray" height="auto" >
            <EditableArea fontSize="1.5rem" placeholder={'Example Topic'} value={topic ?? ''} onText={setTopic} />
        </FlexContainer>
        <FlexContainer width="100%" padding="0.1rem" height="auto" overflowY="auto" maxHeight="35vh">
            <EditableArea placeholder={`Nice weather we've innit?`} fontSize="1.2rem" value={content ?? ''} onText={setContent} />
        </FlexContainer>
        <FlexContainer width="100%" gap="0.2rem" height="auto" direction="row" alignItems="center" justifyContent="flex-start" >
            <Toolbar />
            <Settings setVisibility={(state) => setVisibility(state)} visibility={visibility} />

            <FlexContainer width="70%" height="auto" direction="row" alignItems="center" justifyContent="flex-end" gap="0.5rem" >
                {topic && <CharacterCounter text={topic} maxLength={POST_TOPIC_MAX_LENGTH} />}
                {content && <CharacterCounter text={content} maxLength={POST_TEXT_MAX_LENGTH} />}
                {content && <Button onClick={handleAddPost} text="Publish" backgroundColor="#0000" fontSize="1rem" fontWeight="600" padding="0.15rem" withoutShadow borderRadius="10px" border="1px solid black" disabled={isTooLong} />}
            </FlexContainer>
        </FlexContainer>

    </FlexContainer>;
}


const Toolbar = () => {
    return <FlexContainer width="auto" height="5vh" gap="0.58rem" alignItems="center" justifyContent="flex-start">
        <Interaction interactionIcon={"photo_upload"} width={"25"} height={"25"} isInteracted={false} defaultColor={"black"} interactionColor="gray" />
        <Interaction interactionIcon={"gif"} width={"25"} height={"25"} isInteracted={false} defaultColor={"black"} interactionColor="gray" />
        <Interaction interactionIcon={"tag"} width={"25"} height={"25"} isInteracted={false} defaultColor={"black"} interactionColor="gray" />
        <Interaction interactionIcon={"pin_place"} width={"25"} height={"25"} isInteracted={false} defaultColor={"black"} interactionColor="gray" />
    </FlexContainer>;
};

interface CharacterCounterProps {
    text: string;
    maxLength: number;
}
const CharacterCounter = (props: CharacterCounterProps) => {
    return <CustomText backgroundColor="rgba(0, 0, 0, 0.12)" padding="0.2rem" borderRadius="15px" text={`${props.text.length} / ${props.maxLength}`} fontWeight="600" />;
};

const OPTIONS = [
    {title: "Public", description: "Let every user see it"},
    {title: "Friends", description: "Only your friends will see it"},
    {title: "Private", description: "Maybe keep it private"},
];
interface SettingsProps {
    setVisibility: (type: string) => void;
    visibility: string;
}
const Settings = (props: SettingsProps) => {
    const [isBarShown, setBarShown] = useState<boolean>(false);

    return (
        <FlexContainer width="auto" justifyContent="center" alignItems="center" height="100%" >
            <FlexContainer position="relative" width="fit-content" height="fit-content">
                <button
                    onClick={() => setBarShown(prev => !prev)}
                    aria-haspopup="menu"
                    aria-expanded={isBarShown}
                    style={{background: "none", border: "none", padding: 0, cursor: "pointer"}}
                >
                    <Icon name="settings" width="25" height="25" />
                </button>

                <div
                    style={{
                        position: "absolute",
                        top: "calc(100% + 8px)",
                        left: "50%",
                        transform: "translateX(-50%)",
                        zIndex: 10,
                    }}
                >
                    {isBarShown && <FlexContainer
                        direction="column"
                        width="max-content"
                        minWidth="10rem"
                        padding="0.2rem"
                        borderRadius="10px"
                        boxShadow="1px 1px 2px #0004"
                        backgroundColor="rgba(230, 230, 230, 0.51)" height={"auto"}>
                        {OPTIONS.map((option, i) => (
                            <FlexContainer
                                key={option.title}
                                direction="column"
                                onClick={() => props.setVisibility(option.title)}
                                backgroundColor={props.visibility === option.title ? 'rgba(153, 214, 238, 0.27)' : '#0000'}
                                padding="0.1rem"
                                borderBottom={i < OPTIONS.length - 1 ? "1px solid gray" : "none"} width={"auto"} height={"auto"}                                >
                                <CustomText text={option.title} fontSize="1.2rem" fontWeight="600" />
                                <CustomText text={option.description} fontSize="0.7rem" fontWeight="400" />
                            </FlexContainer>
                        ))}
                    </FlexContainer>}
                </div>

            </FlexContainer>
        </FlexContainer>
    );
};