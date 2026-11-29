interface Personal {
  first_name: string | null;
  last_name: string | null;
  living_place: string | null;
  gender: string;
  birth_date: string | null;
}

interface Account {
  email: string | null;
  username:string | null
  password: string | null;
  repassword: string | null;
}

interface StepHeader {
  text:string;
  bolderText:string
}

type TSteps = 'personal' | 'account' | 'confirmation' |'avatar';

export {Personal, Account, TSteps,StepHeader};