import {ACCOUNT_CONFIG} from "../../../../Configurations/account.config";
import {PERSONAL_CONFIG} from "../../../../Configurations/personal.config";
import {Validify} from "../../../../Services/Validify";
import type {Account, Personal} from "./types";

export function getAge(birth_date: Date, currentDate: Date) {
    let age = currentDate.getFullYear() - birth_date.getFullYear();
    const birthdayMonth = birth_date.getMonth() + 1;
    const birthdayDay = birth_date.getDate();
    const currentMonth = currentDate.getMonth() + 1;
    const currentDay = currentDate.getDate();
    const hadBirthday = (currentMonth > birthdayMonth) || (currentMonth === birthdayMonth && currentDay >= birthdayDay);
    if (!hadBirthday) age--;
    return age;
}


export function isPersonalDataValid(data: Personal) {
    if (!data.first_name || !data.last_name) return false;
    return (Validify.validateString(data.first_name, {
        minLength: PERSONAL_CONFIG.FIRST_NAME.MIN,
        maxLength: PERSONAL_CONFIG.FIRST_NAME.MAX,
        canBeNull: false,
        regex: /^[^0-9]*$/,
    }) && Validify.validateString(data.last_name, {
        minLength: PERSONAL_CONFIG.LAST_NAME.MIN,
        maxLength: PERSONAL_CONFIG.LAST_NAME.MAX,
        canBeNull: false,
        regex: /^[^0-9]*$/,
    }) && data.birth_date != undefined && getAge(new Date(data.birth_date), new Date()) >= PERSONAL_CONFIG.BIRTHDAY.MIN_AGE && getAge(new Date(data.birth_date), new Date()) <= PERSONAL_CONFIG.BIRTHDAY.MAX_AGE);
}


export function isAccountDataValid(data: Account) {
    if (!data.email || !data.password || !data.repassword) return false;
    return (
        Validify.validateString(data.email, {
            minLength: ACCOUNT_CONFIG.EMAIL.MIN,
            maxLength: ACCOUNT_CONFIG.EMAIL.MAX,
            trimmed: true,
            regex: /[^@]+@[^@]+\.[^@]+/
        }) &&
        Validify.validateString(data.password, {
            minLength: ACCOUNT_CONFIG.PASSWORD.MIN,
            maxLength: ACCOUNT_CONFIG.PASSWORD.MAX,
            trimmed: true,
        }) &&
        Validify.validateString(data.repassword, {
            minLength: ACCOUNT_CONFIG.PASSWORD.MIN,
            maxLength: ACCOUNT_CONFIG.PASSWORD.MAX,
            trimmed: true,
        }) && Validify.validateString(data.password, {expectedValues: [data.repassword]})
    );
}

