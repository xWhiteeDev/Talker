import FlexContainer from "../../FlexContainer/FlexContainer";
import {Icon} from "../../Icon/Icon";
import type {ICreatorOptionBarIconAction, ICreatorOptionBarProps} from "../types";


export default function CreatorOptionBar(props: ICreatorOptionBarProps) {
    const defaultIcons: ICreatorOptionBarIconAction[] = [
        {
            name: 'photo_upload',
            iconName: 'photo_upload',
            width: '25',
            height: '25'
        },
        {
            name: 'pin_place',
            iconName: 'pin_place',
            width: '25',
            height: '25'
        },
        {
            name: 'tag',
            iconName: 'tag',
            width: '25',
            height: '25'
        },
        {
            name: 'gif',
            iconName: 'gif',
            width: '25',
            height: '25'
        },
        ...props.icons
    ];
    return (
        <FlexContainer {...props} direction="row">
            {
                defaultIcons.map((icon) => <Icon key={crypto.randomUUID()} width={icon.width} height={icon.height} name={icon.dataIcons ? icon.dataIcons[icon.index ?? 0].iconName : icon.iconName} onClick={icon.action} onHover={icon.hover} />)
            }
        </FlexContainer>
    );
}