import {useEffect, useState} from 'react';
import emitServer from '../../Lib/API/emitServer';
import {EmitError} from '../../Lib/Error/EmitError';
import {useNavigate} from 'react-router-dom';
import {AuthContext} from './AuthContext';
import type {AuthLoginResponse, AuthorizedUser, AuthorizationResult} from './types';
import {debugAvatar} from '../../Assets/debug';

export function AuthContextProvider({children}: React.PropsWithChildren) {
  const [isLogin, setLoginState] = useState<boolean>(false);
  const [isLoading, setLoading] = useState<boolean>(true);
  const [user, setUser] = useState<AuthorizedUser | undefined>(undefined);
  const nav = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const checkSession = () => emitServer<AuthLoginResponse>('/api/auth/isAuth', 'GET', {signal: controller.signal});
        let sessionResult;
        try {
          sessionResult = await checkSession();
        } catch (error) {
          // Access token lives only 5 minutes - try to renew it with the refresh token before giving up.
          if (!(error instanceof EmitError) || error.statusCode !== 401) throw error;
          await emitServer('/api/auth/refresh', 'POST', {signal: controller.signal});
          sessionResult = await checkSession();
        }
        if (sessionResult.success && sessionResult.data) {
          setLoginState(true);
          setUser({
            firstName: sessionResult.data.first_name,
            lastName: sessionResult.data.last_name,
            welcomeSeen: sessionResult.data.welcome_seen,
            username: sessionResult.data.username,
            avatarUrl: debugAvatar,
            localId: sessionResult.data.id
          });
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error(error);
      } finally {
        // An aborted run (React StrictMode mounts the effect twice) must not end the loading state,
        // otherwise the guards redirect to /signin before the real session check finishes.
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => {
      controller.abort();
    };
  }, []);

  async function setLogged(email: string, password: string): Promise<AuthorizationResult> {
    const result = await emitServer<AuthLoginResponse>('/api/auth/signin', 'POST', {data: {email, password}});

    if (!result.success || !result.data) {
      return {status: 'error'};
    }

    const {verified, first_name: firstName, last_name: lastName, welcome_seen: welcomeSeen, id} = result.data;

    if (verified === 'unverified') return {status: 'unverified'};
    if (verified === 'suspended') return {status: 'suspended'};

    setLoginState(true);
    setUser({firstName, lastName, welcomeSeen, avatarUrl: debugAvatar, username: result.data.username, localId: id});
    return {status: 'ok', welcomeSeen};
  }
  async function logout(): Promise<boolean> {
    try {
      const result = await emitServer<AuthLoginResponse>('/api/auth/logout', 'POST', undefined);
      if (result.success == true) {
        setLoginState(false);
        setUser(undefined);
        nav('/signin');
        console.log('[LOG] Logged out');
      }
      return true;
    } catch (error) {
      return false;
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user: user,
        setLogged: setLogged,
        logout: logout,
        isLogin: isLogin,
        isLoading: isLoading,
        setUser: setUser,
        setLoginState,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
