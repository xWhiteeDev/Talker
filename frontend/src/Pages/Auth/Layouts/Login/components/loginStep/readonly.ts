import type {IconName} from "../../../../../../Components/Icon";
import type {features} from "../../readonly";

interface LoginMethodsObject {
    iconName: IconName,
    borderColor: string;
    text: string;
    bolderText: string;
}

export const LOGIN_METHODS: LoginMethodsObject[] = [
    {
        iconName: 'google',
        borderColor: 'orange',
        text: 'Sign in with',
        bolderText: 'Google'
    },
    {
        iconName: 'apple',
        borderColor: 'black',
        text: 'Sign in with',
        bolderText: 'Apple'
    },
    {
        iconName: 'phone',
        borderColor: 'white',
        text: 'Sign in with',
        bolderText: 'phone number'
    },
] as const;



export const BAR_ICONS: (keyof typeof features)[] = [
    'chat',
    'group',
    'add_user',
    'adventures',
    'news'

];