export type TAPIMethod = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';

export interface EmitResponse<T> {
    success:boolean
    message?:string;
    data?:T
}
export interface CurrentUser {
    id:number
}
