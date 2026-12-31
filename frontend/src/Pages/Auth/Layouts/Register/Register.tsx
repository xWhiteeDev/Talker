import React, {useState} from 'react';
import CustomText from '../../../../Components/CustomText/CustomText';
import style from './Register.module.css';
import type {Account, Personal, StepHeader, TSteps} from './types';
import AccountStep from './steps/AccountStep/AccountStep';
import ConfirmationStep from '../ConfirmationStep/ConfirmationStep';
import PersonalStep from './steps/PersonalStep/PersonalStep';
import {useNavigate} from 'react-router-dom';
import AvatarStep from '../AvatarStep/AvatarStep';


function Register() {
  const [step, setStep] = useState<TSteps>('personal');
  const nav = useNavigate();
  const [personalData, setPersonal] = useState<Personal>({
    first_name: null,
    last_name: null,
    birth_date: null,
    living_place: null,
    gender: 'Prefer not to say',
  });
  const [accountData, setAccount] = useState<Account>({
    email: null,
    username: null,
    password: null,
    repassword: null,
  });
  const renderCurrentStep = () => {
    const steps: Record<TSteps, React.JSX.Element> = {
      personal: <PersonalStep setStep={setStep} setPersonal={setPersonal} personal={personalData} />,
      account: <AccountStep setStep={setStep} personal={personalData} setAccount={setAccount} account={accountData} />,
      confirmation: (accountData.email ? <ConfirmationStep email={accountData.email} onConfirmed={() => nav('/signin')} /> : <div>Missing email</div>),
      avatar: <AvatarStep />
    };
    return steps[step];
  };

  const headers: Record<TSteps, StepHeader> = {
    account: {
      text: 'Let us',
      bolderText: 'know you better.'

    },
    personal: {
      text: 'Let us',
      bolderText: 'know you better.'
    },
    confirmation: {
      text: 'Great! Now we sent to your email inbox an confirmation.',
      bolderText: ''
    },
    avatar: {
      text: "That's our last meeting! Now please upload your avatar",
      bolderText: 'if you want.'
    }
  };
  return (
    <>
      <div className={style.container}>
        <div className={style.loginContainer}>
          <CustomText
            text={
              <span>{headers[step].text} <b>{headers[step].bolderText}</b></span>
            }
          color="black"
          fontSize="1.5rem"
          textAlign="center"
          />
          {renderCurrentStep()}
        </div>
      </div>
    </>
  );
}
export default Register;
