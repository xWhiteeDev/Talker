import Button from "../../../../Components/Button/Button";
import CustomText from "../../../../Components/CustomText/CustomText";
import FlexContainer from "../../../../Components/FlexContainer/FlexContainer";

export default function AvatarStep() {
    return <FlexContainer direction="column" width="95%" height="45%">
        <FlexContainer direction="row" width="100%" height="55%" justifyContent="center" alignItems="center">
            <FlexContainer width="40%" height="95%" justifyContent="center" alignItems="center">

            </FlexContainer>
            <FlexContainer direction="column" width="50%" height="87%" justifyContent="flex-start" alignItems="center">
                <CustomText text="Requirements:" fontSize={"1.2rem"} fontWeight="600" />
                <CustomText text="- Max image size: 1MB" fontWeight="600" />
                <CustomText text="- Allowed extensions: (.jpg, .png, .jpeg)" fontWeight="600" />
            </FlexContainer>

        </FlexContainer>
        <FlexContainer direction="column" gap="0.5rem" width="100%" height="45%" justifyContent="center" alignItems="center">
            <CustomText text="If you don't want upload avatar - that's okay. We will give you default avatar." fontSize={"1rem"} textAlign="center" fontWeight="600" />
            <Button disabled width="30%" height="25%" withoutShadow backgroundColor="#4dc060be" text="Confirm" color="black" itemsAlignPosition="center" itemsJustifyPosition="center" fontSize="1.2rem" fontWeight="600" />
        </FlexContainer>

    </FlexContainer>;
}

//TODO: Avatar upload step