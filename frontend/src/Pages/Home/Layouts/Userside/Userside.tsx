import {useNavigate} from 'react-router-dom';
import CustomText from '../../../../Components/CustomText/CustomText';
import FlexContainer from '../../../../Components/FlexContainer/FlexContainer';
import UserAvatar from '../../../../Components/User/UserAvatar/UserAvatar';
import {buttonsList} from './buttonsList';
import type {UserLayoutProps} from './types';
import Button from '../../../../Components/Button/Button';
import {useAuth} from '../../../../Hooks/useAuth';

export default function Userside(props: UserLayoutProps) {
  const {user} = useAuth();
  const nav = useNavigate();
  const buttonCallbacks = {
    id: [
      {
        cb: () => nav(`/`)
      },
      {
        cb: () => nav(`/profile/${user?.localId}`)
      }
    ]
  };

  return (
    <FlexContainer width={props.width ?? '100%'} height={props.height ?? '100%'} backgroundColor={props.backgroundColor} borderRadius={props.borderRadius} justifyContent="center" alignItems="center" gap="0.3rem">
      <FlexContainer direction="column" gap={'0.2rem'} width={'100%'} height={'96%'} justifyContent={'flex-start'} alignItems={'center'}>
          <UserAvatar borderRadius='100%' avatarUrl={props.avatarUrl}  height='9rem' aspectRatio='1/1' />
          <CustomText text={`${props.firstName} ${props.lastName}`} color="black" fontWeight="600" fontSize="1.3rem" />
          <CustomText text={`@${props.username}`} color="#1111116c" fontWeight="600" fontSize="1.3rem" />
          <FlexContainer
              width="auto"
              height="auto"
              justifyContent="flex-start"
              alignItems="center"
              gap="2rem"
              direction="column"
              margin="1.2rem"
          >
              {buttonsList.map((b) => (
                  <Button onClick={() => {
                      const element = buttonCallbacks.id[b.id];
                      element.cb();
                  }} {...b} key={b.id} />
              ))}
          </FlexContainer>
      </FlexContainer>

    </FlexContainer>
  );
}
