import type {ObjectRequirements} from "../../services/types.js";
import {ACCOUNT_CONFIG} from "../../configurations/account.config.js";

export const confirmationObjectRequirements: ObjectRequirements = {
    email: {
        type: 'string',
        requirements: {
            minLength: ACCOUNT_CONFIG.EMAIL.MIN,
            maxLength: ACCOUNT_CONFIG.EMAIL.MAX,
            regex: ACCOUNT_CONFIG.EMAIL.REGEX,
            canBeNull: false,
            trimmed: true,
        }
    },
    code: {
        type: 'string',
        requirements: {
            minLength: ACCOUNT_CONFIG.CODE.MIN,
            maxLength: ACCOUNT_CONFIG.CODE.MAX,
            canBeNull: false,
            regex: ACCOUNT_CONFIG.CODE.REGEX
        }
    },

};

export const resendCodeObjectRequirements: ObjectRequirements = {
    email: {
        type: 'string',
        requirements: {
            minLength: ACCOUNT_CONFIG.EMAIL.MIN,
            maxLength: ACCOUNT_CONFIG.EMAIL.MAX,
            regex: ACCOUNT_CONFIG.EMAIL.REGEX,
            canBeNull: false,
            trimmed: true
        }
    }
};