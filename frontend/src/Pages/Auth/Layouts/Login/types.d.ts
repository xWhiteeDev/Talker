interface LoginData {
  email: string | null;
  password: string | null;
}
type TAccountStatus = 'unverified' | 'verified' | 'suspended';