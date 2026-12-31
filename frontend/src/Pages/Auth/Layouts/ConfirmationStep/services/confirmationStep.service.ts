import {ACCOUNT_CONFIG} from "../../../../../Configurations/account.config";
import emitServer from "../../../../../Lib/API/emitServer";
import {EmitError} from "../../../../../Lib/Error/EmitError";
import type {ObjectRequirements, StringRequirements} from "../../../../../Services/types";
import {Validify} from "../../../../../Services/Validify";


const LOCAL_VALIDATION_OBJECT: ObjectRequirements = {
    code: {
        type: 'string',
        requirements: {
            minLength: ACCOUNT_CONFIG.CODE.MIN,
            maxLength: ACCOUNT_CONFIG.CODE.MAX,
            canBeNull: false,
            trimmed: true
        }
    },
    normalizedEmail: {
        type: 'string',
        requirements: {
            minLength: ACCOUNT_CONFIG.EMAIL.MIN,
            maxLength: ACCOUNT_CONFIG.EMAIL.MAX,
            regex: ACCOUNT_CONFIG.EMAIL.REGEX,
            canBeNull: false,
            trimmed: true
        }
    }
} as const;

const LOCAL_EMAIL_VALIDATION_OBJECT: StringRequirements = {
    minLength: ACCOUNT_CONFIG.EMAIL.MIN,
    maxLength: ACCOUNT_CONFIG.EMAIL.MAX,
    regex: ACCOUNT_CONFIG.EMAIL.REGEX,
    canBeNull: false,
    trimmed: true
} as const;

interface ConfirmAccountArgs {
    confirmCodeEffectFunction: () => void;
    setErrorEffectFunction: (text: string) => void;
    setCodeEffectFunction: (code: string | null) => void;
}
interface ResendCodeArgs extends Omit<ConfirmAccountArgs, 'confirmCodeEffectFunction'> {
    isResendButtonDisabled: boolean;
    setResendButtonDisabled: (state: boolean) => void;
}

async function confirmAccount(code: string , email: string, superArgs: ConfirmAccountArgs) {
    try {
        const normalizedEmail: string = email.toLowerCase();
        const codeVerifyObject: Record<string, string > = {code, normalizedEmail};
        const validationResult = Validify.validateObject(codeVerifyObject, LOCAL_VALIDATION_OBJECT);
        if (!validationResult) {
            throw new Error('Cannot confirm account!');
        }
        const confirmationResult = await emitServer('/api/code/confirmCode', 'POST', {data: {code:codeVerifyObject.code, email:codeVerifyObject.normalizedEmail}});
        if (!confirmationResult.success) {
            throw new Error('Operation failed');
        }
        superArgs.confirmCodeEffectFunction();
        return true;


    } catch (error) {
        console.error(`[ERR]: Script caught an error when tried to confirm an account... Contact with developer with steps which are you did`);
        console.error(error);
        const errorMessage = error instanceof EmitError || error instanceof Error ? error.message : 'Unknown error';
        superArgs.setErrorEffectFunction(errorMessage);
        superArgs.setCodeEffectFunction(null);
        return false;
    }
}

async function resendCode(email: string, superArgs: ResendCodeArgs) {
    if (superArgs.isResendButtonDisabled) return false;
    const normalizedEmail: string = email.toLowerCase();
    try {
        const validationResult = Validify.validateString(normalizedEmail, LOCAL_EMAIL_VALIDATION_OBJECT);
        if (!validationResult) {
            throw new Error('Cannot resend code!');
        }

        const resendCodeResult = await emitServer('/api/code/resendCode', 'POST', {data: {email:normalizedEmail}});

        if (!resendCodeResult.success) {
            throw new Error('Operation failed');
        }

        superArgs.setCodeEffectFunction(null);

        superArgs.setResendButtonDisabled(true);

        superArgs.setErrorEffectFunction('');

        setTimeout(() => {
            superArgs.setResendButtonDisabled(false);
        }, 60000);
        return true;

    } catch (error) {
        console.error(`[ERR]: Script caught an error when tried to resend code... Contact with developer with steps which are you did`);
        console.error(error);
        const errorMessage = error instanceof EmitError || error instanceof Error ? error.message : 'Unknown error';
        superArgs.setErrorEffectFunction(errorMessage);
        superArgs.setCodeEffectFunction(null);
        return false;
    }
}


export default {confirmAccount, resendCode};