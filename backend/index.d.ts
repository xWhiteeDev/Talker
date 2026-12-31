import type {CurrentUser} from "./dependencies/Account/types.ts";




interface ResponseJSONDeclaration {
    success: boolean;
    data?: unknown;
    message?:string
}


declare module 'express' {
    interface Request {
        currentUser?: CurrentUser;
        otherUserId?: number;
    }
    interface Response {
        json(declaration: ResponseJSONDeclaration);
    }
}

