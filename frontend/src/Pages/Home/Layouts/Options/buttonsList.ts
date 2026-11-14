import type {ButtonProps} from "../../../../Components/Button/types";

export const buttonsList: (ButtonProps & {id: number;})[] = [
    {
        id: 1,
        borderRadius: '50%',
        iconAspectRatio: '1/1',
        iconWidth: '25',
        iconHeight: '25',

        padding: '4%',
        withoutShadow: true,
        icon: 'moon',
        backgroundColor: 'white',
    },
    {
        id: 2,
        borderRadius: '50%',
        iconAspectRatio: '1/1',
        iconWidth: '25',
        iconHeight: '25',
        padding: '4%',
        withoutShadow: true,
        icon: 'help',
        backgroundColor: 'white',
    },
    {
        id: 3,
        borderRadius: '50%',
        iconWidth: '25',
        iconHeight: '25',
        padding: '4%',

        withoutShadow: true,
        icon: 'logout',
        backgroundColor: 'white',
    },
];