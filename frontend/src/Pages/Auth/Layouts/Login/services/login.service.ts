import type React from "react";
import type {AuthorizationResult, TLoginReturnUserState} from "../../../../../Contexts/AuthContext/types";
import {Validify} from "../../../../../Services/Validify";
import type {ObjectRequirements} from "../../../../../Services/types";
import {ACCOUNT_CONFIG} from "../../../../../Configurations/account.config";
import type {LoginData, TLoggingSteps} from "../types";
import {EmitError} from "../../../../../Lib/Error/EmitError";
import type {NavigateFunction} from "react-router-dom";

interface SubmitLoginFormArgs {
    formElementEvent: React.SubmitEvent<HTMLFormElement>;
    loginData: LoginData;
    setLogged: (email: string, password: string) => Promise<AuthorizationResult>;
    setStep: React.Dispatch<React.SetStateAction<TLoggingSteps>>;
    setErrorMessage(text:string | null):void
}

const localValidationObject: ObjectRequirements = {
    email: {
        type: 'string',
        requirements: {
            canBeNull: false,
            trimmed: true,
            minLength: ACCOUNT_CONFIG.EMAIL.MIN,
            maxLength: ACCOUNT_CONFIG.EMAIL.MAX,
            regex: ACCOUNT_CONFIG.EMAIL.REGEX
        }
    },
    password: {
        type: 'string',
        requirements: {
            canBeNull: false,
            trimmed: false,
            minLength: ACCOUNT_CONFIG.PASSWORD.MIN,
            maxLength: ACCOUNT_CONFIG.PASSWORD.MAX
        }
    }
};

const navigatingPoints: Record<TLoginReturnUserState, string> = {
    ok: "/",
    unverified: "/signin",
    suspended: "/signin",
    error: "/signin" //TODO: In future think about separated page for suspended and error
};


async function handleSubmitLoginForm(args: SubmitLoginFormArgs): Promise<boolean> {
    args.formElementEvent.preventDefault();
    args.setErrorMessage(null)
    const loginData = args.loginData;
    const validationResult = Validify.validateObject(loginData, localValidationObject);
    if (!validationResult) {
        args.setErrorMessage('Input fields validation goes wrong!')
        return false;
    }
    try {
        await args.setLogged(loginData.email!, loginData.password!); //! Because these values cannot be null after validation.
        return true;
    } catch (error) {
        if (error instanceof EmitError) {
            if (error.statusCode === 403) {
                args.setStep('confirmation');
                return false
            }
            args.setErrorMessage(error.message)
        } else {
            args.setErrorMessage('Server have troubles try again later!')
        }
        return false;
    }
}

export interface ConfirmationAccountArgs {
    loginData: LoginData;
    navigation: NavigateFunction;
    setLogged: (email: string, password: string) => Promise<AuthorizationResult>;
    setStep: React.Dispatch<React.SetStateAction<TLoggingSteps>>;
}

async function handleConfirmAccount(args: ConfirmationAccountArgs): Promise<boolean> {
    const loginData = args.loginData;
    const validationResult = Validify.validateObject(loginData, localValidationObject);
    if (!validationResult) {
        console.error('[DEBUG]: Validationg of login data in confirmation  goes wrong!');
        return false;
    }
    try {
        const result = await args.setLogged(loginData.email!, loginData.password!); //! - used again with same reason as above
        args.navigation(navigatingPoints[result.status]);
        return true;
    } catch (error) {
        console.error(`[ERR:] Something goes wrong with logged function in confirmation account`);
        return false;
    }
};

export default {handleSubmitLoginForm, handleConfirmAccount};