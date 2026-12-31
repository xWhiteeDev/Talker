import Button from '../../../../Components/Button/Button';
import FlexContainer from '../../../../Components/FlexContainer/FlexContainer';

import type {ButtonListMember} from "./types.ts";
import {useAuth} from "../../../../Hooks/useAuth.tsx";

export default function Options() {
  const {logout} = useAuth()
  const buttonsList:ButtonListMember[] = [
    {
      id: 1,
      icon: 'moon',
      cb:()=>{
        //TODO: Implement dark/bright module in future
        console.log('It will be implmented in future.')
      }
    },
    {
      id: 2,
      icon: 'help',
      cb:()=>{
        //TODO: Implement help page in future
        console.log('It will be implmented in future.')
      }
    },
    {
      id: 3,
      icon: 'logout',
      cb:async() => {
       await  logout()
      }
    },
  ];
  return (
    <FlexContainer width="90%" height="70%" gap="2%" alignItems="center" justifyContent="flex-end" borderRadius="10px">
      {buttonsList.map((b) => (
        <Button backgroundColor={'white'} icon={b.icon} borderRadius={'50%'} iconAspectRatio={'1/1'} iconHeight={'25'} iconWidth={'25'} padding={'4%'} withoutShadow key={b.id} onClick={()=>b.cb ? b.cb() : undefined} />
      ))}
    </FlexContainer>
  );
}
