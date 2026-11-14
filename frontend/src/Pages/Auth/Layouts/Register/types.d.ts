interface Personal {
  first_name: string | null;
  last_name: string | null;
  living_place: string | null;
  gender: string;
  birth_date: string | null;
}

interface Account {
  email: string | null;
  password: string | null;
  repassword: string | null;
}
type TSteps = 'personal' | 'account' | 'confirmation';

export {Personal, Account, TSteps};