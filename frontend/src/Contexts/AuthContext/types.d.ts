export interface AuthContextValue {
    user: AuthorizedUser | undefined;
    setLogged(email: string, password: string): Promise<AuthorizationResult>;
    isLogin: boolean;
    isLoading: boolean;
    logout(): Promise<boolean>;
    setUser(data: AuthorizedUser | undefined): void;
    setLoginState(state: boolean): void;
}

export interface AuthLoginResponse {
    id: number;
    first_name: string;
    last_name: string;
    verified: TAccountStatus;
    username: string;
    welcome_seen: boolean;
    avatar:string
}
export interface AuthorizedUser {
    firstName: string;
    lastName: string;
    welcomeSeen: boolean;
    username: string;
    localId: number;
    avatar:string

}
export interface AuthorizationResult {
    status: TLoginReturnUserState;
    welcomeSeen?: boolean;
}
export type TLoginReturnUserState = 'ok' | 'unverified' | 'suspended' | 'error';