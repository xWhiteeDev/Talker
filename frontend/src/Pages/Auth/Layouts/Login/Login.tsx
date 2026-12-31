import CustomText from '../../../../Components/CustomText/CustomText';
import style from './Login.module.css';
import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAuth} from '../../../../Hooks/useAuth';
import {LoginStep} from './components/loginStep/LoginStep';
import ConfirmationStep from '../ConfirmationStep/ConfirmationStep';
import loginService from './services/login.service';
import type {LoginData, TLoggingSteps} from './types';
import {features} from './readonly';

function Login() {
  const [showcase, setShowcase] = useState<keyof typeof features>('add_user');
  const nav = useNavigate();
  const [loginData, setLoginData] = useState<LoginData>({email: null, password: null});
  const [step, setStep] = useState<TLoggingSteps>('login');
  const [loginError,setLoginError] = useState<string | null>(null)
  const {setLogged} = useAuth();

  return (
    <>
      {showcase && step == 'login' && (
        <LoginStep
          onLoginConfirmation={(e) => loginService.handleSubmitLoginForm({
            formElementEvent: e,
            loginData: loginData,
            setLogged: setLogged,
            setStep: setStep,
            setErrorMessage:setLoginError
          })}
          errorText={loginError}
          loginData={loginData}
          setLoginData={setLoginData}
          onSignUpClick={() => nav('/signup')}
          showcase={showcase}
          setShowcase={setShowcase}

        ></LoginStep>
      )}
      {step === 'confirmation' && loginData.email && loginData.password && (
        <div className={style.confirmationFixture}>
          <CustomText text="One more thing." color="black" fontSize="1.4rem" fontWeight="600" />
          <ConfirmationStep email={loginData.email} onConfirmed={() => loginService.handleConfirmAccount({
            loginData: loginData,
            navigation: nav,
            setLogged: setLogged,
            setStep: setStep
          })} />
        </div>
      )}
    </>
  );
}
export default Login;
