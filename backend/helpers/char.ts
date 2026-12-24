import {randomInt} from 'node:crypto';

const characters = [
    'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
    'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
    'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
    '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'
] as const;
export function generateRandomLetter(): string {
    const randomLetterIndex: number = randomInt(characters.length);
    return characters[randomLetterIndex] as string;
}
export function generateRandomCode(maxLength: number): string {
    let codeMembers: string[] = [];
    for (let i = 0; i < maxLength; i++) {
        const randomLetter = generateRandomLetter();
        codeMembers.push(randomLetter);
    }
    return codeMembers.join('');
}

export const isStringValid = (str:string,minLength:number,maxLength:number,regex?:RegExp) => typeof str === 'string' && str.length >= minLength && str.length <= maxLength && (regex && regex.test(str))
export const isNumberCorrect = (num:number) => typeof num === 'number' && num >= 0 && !isNaN(num)
