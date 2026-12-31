import FlexContainer from "../../../Components/FlexContainer/FlexContainer";

interface BackgroundProps {
    url:string | undefined
}

export default function Background(props:BackgroundProps) {
    return <FlexContainer backgroundRepeat={'no-repeat'} borderRadius="10px" width="100%" height="17vh" backgroundSize={'cover'}   backgroundClip="noclip"
        backgroundImage={props.url}>
    </FlexContainer>;
}