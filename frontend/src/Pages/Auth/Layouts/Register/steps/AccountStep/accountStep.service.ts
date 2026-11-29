import {ACCOUNT_CONFIG} from "../../../../../../Configurations/account.config";

export const ACCOUNT_INPUTS = [
  {
    name: 'email',
    type: 'email',
    icon: 'email',
    placeholder: 'E-mail',
    minLength: ACCOUNT_CONFIG.EMAIL.MIN,
    maxLength: ACCOUNT_CONFIG.EMAIL.MAX,
    iconHeight: '35',
    iconWidth: '35',
    borderErrorCondition: (length: number) => length < ACCOUNT_CONFIG.EMAIL.MIN || length > ACCOUNT_CONFIG.EMAIL.MAX
  },
  {
    name: 'username',
    type: 'text',
    icon: 'username',
    placeholder: 'Username',
    minLength: ACCOUNT_CONFIG.USERNAME.MIN,
    maxLength: ACCOUNT_CONFIG.USERNAME.MAX,
    iconHeight: '35',
    iconWidth: '35',
    borderErrorCondition: (length: number) => length < ACCOUNT_CONFIG.USERNAME.MIN || length > ACCOUNT_CONFIG.USERNAME.MAX
  },
  {
    name: 'password',
    type: 'password',
    icon: 'password',
    placeholder: 'Password',
    iconHeight: '35',
    iconWidth: '35',
    minLength: ACCOUNT_CONFIG.PASSWORD.MIN,
    maxLength: ACCOUNT_CONFIG.PASSWORD.MAX,
    borderErrorCondition: (length: number) => length < ACCOUNT_CONFIG.PASSWORD.MIN || length > ACCOUNT_CONFIG.PASSWORD.MAX

  },
  {
    name: 'repassword',
    type: 'password',
    icon: 'password',
    iconHeight: '40',
    iconWidth: '30',

    placeholder: 'Re-type password',
    minLength: ACCOUNT_CONFIG.PASSWORD.MIN,
    maxLength: ACCOUNT_CONFIG.PASSWORD.MAX,
    borderErrorCondition: (length: number) => length < ACCOUNT_CONFIG.PASSWORD.MIN || length > ACCOUNT_CONFIG.PASSWORD.MAX

  },
] as const;
