import CustomText from "../../../Components/CustomText/CustomText";
import FlexContainer from "../../../Components/FlexContainer/FlexContainer";
import type {IconName} from "../../../Components/Icon";
import {Icon} from "../../../Components/Icon/Icon";

interface AboutUserProps {
    livingPlace?: string;
    gender?: string;
    birthday?: string;
}

interface AboutUserColumns {
    iconName: IconName;
    text: string | undefined;
}

export default function AboutUser(props: AboutUserProps) {
    const aboutColumns: AboutUserColumns[] = [
        {
            iconName: 'pin_place',
            text: props.livingPlace
        },
        {
            iconName: 'gender',
            text: props.gender
        },
        {
            iconName: 'birthday',
            text: props.birthday
        },
    ];

    return <FlexContainer gap="0.5rem" justifyContent="center" width="90%" padding="0.5rem" height="14vh" direction="column">
        {aboutColumns.map(col =>
            <div style={{display: 'inline-flex', gap: '0.5rem'}}>
                <Icon name={col.iconName} width="25" height="25" />
                <CustomText text={col.text ?? 'Not specified'} fontSize={'1.2rem'} />
            </div>
        )}

    </FlexContainer>;
}