import CustomText from "../../../Components/CustomText/CustomText";
import FlexContainer from "../../../Components/FlexContainer/FlexContainer";
import {Icon} from "../../../Components/Icon/Icon";
import UserAvatar from "../../../Components/User/UserAvatar/UserAvatar";
import type {TProfileType, TRelation} from "../../../Types/Unions";
import ButtonsBar from "./ButtonsBar";
import type {FavoriteProfileResponse} from "../../../Types/hooks/Interfaces.ts";


interface IHeaderProps {
    avatar: string;
    fullName: string;
    username: string;
    isVerified: boolean;
    profileType: TProfileType;
    description?: string;
    isClientProfile: boolean;
    relationStatus: TRelation;
    isClientInviter: boolean;
    handleAdd(): void;
    handleAddToFavoriteProfile():Promise<FavoriteProfileResponse>
    handleRemove(): void;
    handleEdit(): void;
    handleAccept(): void;

}

export default function Header(props: IHeaderProps) {
    return <FlexContainer position="relative" boxShadow="1px 2px 2px #00000018" direction="row" width="100%" gap="0.5rem" alignItems="center" padding="0.5rem" height="7.3rem" backgroundColor="white" borderRadius="10px">
        <UserAvatar borderRadius="20px" avatarUrl={props.avatar} height="6rem" aspectRatio="1/1" />
        <FlexContainer width="8vw" height="90%" direction="column"  >
            <FlexContainer gap={'0.4rem'} direction="row">
                <CustomText  text={props.fullName} fontSize={"1.2rem"} fontWeight="600" />
                <Icon hoverable name={'pin'} width={'18'} aspectRatio={'1/1'} onClick={props.handleAddToFavoriteProfile}/>
            </FlexContainer>
            <CustomText text={props.username} fontSize={"1rem"} fontWeight="500" color="#000000d2" />


            <FlexContainer gap="0.4rem" width="auto" height="100%" alignItems="flex-start" justifyContent="flex-start" direction="row">
                <CustomText text={props.profileType} fontWeight="600" fontSize={"1rem"} color="rgba(83, 59, 104, 0.78)" />
                <Icon name={props.isVerified ? 'verified' : 'unverified'} width="22" height="22" color={props.isVerified ? "gold" : 'black'} />
            </FlexContainer>
        </FlexContainer>

        <FlexContainer width="25vw" gap="0.8rem" height="100%" justifyContent="center" alignItems="center" direction="row" >
            <CustomText text={props.description} fontSize={"1rem"} fontWeight="600" />
        </FlexContainer>
        <ButtonsBar isClientProfile={props.isClientProfile} relationStatus={props.relationStatus} isClientInviter={props.isClientInviter} onAdd={props.handleAdd} onRemove={props.handleRemove} onAccept={props.handleAccept} onEdit={props.handleEdit} />

    </FlexContainer>;
}