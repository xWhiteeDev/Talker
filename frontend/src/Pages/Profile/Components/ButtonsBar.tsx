import Button from "../../../Components/Button/Button";
import FlexContainer from "../../../Components/FlexContainer/FlexContainer";
import type {IconName} from "../../../Components/Icon";
import type {TRelation} from "../../../Types/Unions";

interface ButtonsBarProps {
    isClientProfile: boolean;
    relationStatus: TRelation;
    isClientInviter: boolean;
    onAdd: () => void;
    onRemove: () => void;
    onAccept: () => void;
    onEdit: () => void;
}


export default function ButtonsBar(props: ButtonsBarProps) {
    const stacks = props.relationStatus ? {
        'pending': {btns: props.isClientInviter ? [{iconName: 'deny', onClick: props.onRemove, disabled: false}, {iconName: 'wait', disabled: true}] : [{iconName: 'deny', onClick: props.onRemove, disabled: false}, {iconName: 'accept', onClick: props.onAccept, disabled: false}]},
        'accepted':
            {btns: [{iconName: 'remove', onClick: props.onRemove, disabled: false}]}

    } : {btns: props.isClientProfile ? {iconName: 'edit', onClick: props.onEdit} : {iconName: 'add', onClick: props.onAdd}};
    return <FlexContainer gap="0.5rem" direction="row" justifyContent="flex-end" alignItems="center" width="18vw" height="100%">

        {props.relationStatus !== null ? stacks[props.relationStatus]?.btns.map(btn => <Button disabled={btn.disabled} border="2px dashed rgba(0, 0, 0, 0.12)" borderRadius="100px" backgroundColor="rgba(0, 0, 0, 0.04)" iconHeight="35" iconWidth="35" aspectRatio="1/1" withoutShadow itemsAlignPosition="center" icon={btn.iconName as IconName} onClick={btn.onClick} />) : <Button borderRadius="100px" border="2px dashed rgba(5, 5, 5, 0.28)" withoutShadow backgroundColor="rgba(0, 0, 0, 0.04)" iconHeight="30" iconWidth="30" aspectRatio="1/1" itemsAlignPosition="center" icon={stacks.btns?.iconName as IconName} onClick={stacks.btns?.onClick} />}

    </FlexContainer>;
}