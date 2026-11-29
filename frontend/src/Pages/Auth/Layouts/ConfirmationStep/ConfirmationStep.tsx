import {useState} from 'react';
import FlexContainer from '../../../../Components/FlexContainer/FlexContainer';
import Input from '../../../../Components/Input/Input';
import Button from '../../../../Components/Button/Button';
import CustomText from '../../../../Components/CustomText/CustomText';
import {ACCOUNT_CONFIG} from '../../../../Configurations/account.config';
import {CONFIRMATION_BUTTONS} from './readonly';
import confirmationService from './services/confirmationStep.service';


interface ConfirmationProps {
  email: string;
  onConfirmed: () => void;
}

type ButtonKind = 'resend' | 'confirmation';

function ConfirmationStep(props: ConfirmationProps) {
  const [code, setCode] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isResendButtonDisabled, setResendButtonDisabled] = useState<boolean>(false);
  const isCodeValid = !!(code && code.trim().length >= ACCOUNT_CONFIG.CODE.MIN && code.trim().length <= ACCOUNT_CONFIG.CODE.MAX);

  const handlers: Record<ButtonKind, {disabled: boolean, onClick: () => void;}> = {
    'resend': {
      disabled: isResendButtonDisabled,
      onClick: () => confirmationService.resendCode(props.email, {
        isResendButtonDisabled: isResendButtonDisabled,
        setResendButtonDisabled: setResendButtonDisabled,
        setErrorEffectFunction: setMessage,
        setCodeEffectFunction: setCode
      })
    },
    'confirmation': {
      disabled: !isCodeValid,
      onClick: () => confirmationService.confirmAccount(code ?? '', props.email, {
        setErrorEffectFunction: setMessage,
        setCodeEffectFunction: setCode,
        confirmCodeEffectFunction: props.onConfirmed
      })
    }
  };

  return (
    <FlexContainer gap="1rem" width="100%" height="auto" alignItems="center" justifyContent="center" direction="column">
      <CustomText
        textAlign="center"
        text={
          <span>
            System sent into <b>{props.email}</b> a <b>code</b>. Write this code below in input to verify your account. If you don't see
            any e-mail from us - Check spam folder or others
          </span>
        }
        color="black"
      />
      <Input
        minLength={ACCOUNT_CONFIG.CODE.MIN}
        maxLength={ACCOUNT_CONFIG.CODE.MAX}
        fontSize="1rem"
        type="text"
        fontWeight="600"
        width="18vw"
        height="6vh"
        placeholder="Code from email"
        inputMode="numeric"
        autoComplete="one-time-code"
        onInput={(v) => setCode(v)}
        value={code ?? ''}
      />
      {
        CONFIRMATION_BUTTONS.map(btn => <Button {...btn}
          width='12vw'
          height='5vh'
          padding='1rem'
          color='black'
          iconAspectRatio='1/1'
          iconWidth='25'
          iconHeight='25'
          itemsJustifyPosition='center'
          itemsAlignPosition='center'
          fontWeight='600'
          fontSize='0.8rem'
          gap='1rem'
          disabled={handlers[btn.special_type].disabled}
          onClick={handlers[btn.special_type].onClick}
        />)
      }
      <div style={{width: 'auto', height: '2.5vh', color: 'red'}}>{message}</div>
    </FlexContainer>
  );
}
export default ConfirmationStep;
