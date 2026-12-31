import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {AuthService} from '../../../dependencies/Auth/authService.js';

const ACCESS_SECRET = 'test-access-secret';
const REFRESH_SECRET = 'test-refresh-secret';

const personalRow = {id: 1, user_id: 1, first_name: 'Jan', last_name: 'Kowalski', birth_date: '2000-01-01', living_place: null, gender: 'Male', avatar: null};

function makeDeps() {
  const connection = {};
  const accountService = {
    findUserWithCredentials: vi.fn(),
    findUserById: vi.fn(),
    isUserExist: vi.fn(),
    insertUser: vi.fn(),
    isUsernameTaken:vi.fn()
  };
  const personalService = {getPersonal: vi.fn(), insertPersonal: vi.fn()};
  const codeService = {insertCode: vi.fn()};
  const emailer = {send: vi.fn().mockResolvedValue(true)};
  const transactionRunner = {run: vi.fn(async (work: (c: unknown) => Promise<unknown>) => work(connection))};
  const service = new AuthService(accountService as any, personalService as any, codeService as any, emailer as any, transactionRunner as any);
  return {service, accountService, personalService, codeService, emailer, transactionRunner, connection};
}

beforeEach(() => {
  vi.stubEnv('TALKER_SERVER_JWT_ACCESS_SECRET', ACCESS_SECRET);
  vi.stubEnv('TALKER_SERVER_JWT_REFRESH_SECRET', REFRESH_SECRET);
});
afterEach(() => {
  vi.unstubAllEnvs();
});

describe('AuthService.signIn', () => {
  it('rejects with "Failed to sign in" when the user does not exist', async () => {
    const {service, accountService} = makeDeps();
    accountService.findUserWithCredentials.mockResolvedValue(null);
    await expect(service.signIn({email: 'a@b.com', password: 'secret123'})).rejects.toMatchObject({message: 'Failed to sign in', code: 400});
  });
  it('rejects with the same message when the password is wrong', async () => {
    const {service, accountService} = makeDeps();
    accountService.findUserWithCredentials.mockResolvedValue({id: 1, password: await bcrypt.hash('right-pass', 4), status: 'verified'});
    await expect(service.signIn({email: 'a@b.com', password: 'wrong-pass'})).rejects.toMatchObject({message: 'Failed to sign in', code: 400});
  });
  it('rejects with 403 for an unverified account and issues no tokens', async () => {
    const {service, accountService, personalService} = makeDeps();
    accountService.findUserWithCredentials.mockResolvedValue({id: 1, password: await bcrypt.hash('secret123', 4), status: 'unverified'});
    await expect(service.signIn({email: 'a@b.com', password: 'secret123'})).rejects.toMatchObject({message: 'You are unverified', code: 403});
    expect(personalService.getPersonal).not.toHaveBeenCalled();
  });
  it('returns null when personal data is missing', async () => {
    const {service, accountService, personalService} = makeDeps();
    accountService.findUserWithCredentials.mockResolvedValue({id: 1, password: await bcrypt.hash('secret123', 4), status: 'verified'});
    personalService.getPersonal.mockResolvedValue(null);
    await expect(service.signIn({email: 'a@b.com', password: 'secret123'})).resolves.toBeNull();
  });
  it('returns signed access and refresh tokens and the account payload', async () => {
    const {service, accountService, personalService} = makeDeps();
    accountService.findUserWithCredentials.mockResolvedValue({id: 7, password: await bcrypt.hash('secret123', 4), status: 'verified', welcome_seen: true});
    personalService.getPersonal.mockResolvedValue(personalRow);
    const result = await service.signIn({email: 'a@b.com', password: 'secret123'});
    expect(jwt.verify(result!.accessToken, ACCESS_SECRET)).toMatchObject({id: 7, tokenType: 'access'});
    expect(jwt.verify(result!.refreshToken, REFRESH_SECRET)).toMatchObject({id: 7, tokenType: 'refresh'});
    expect(result!.account).toEqual({status: 'verified', first_name: 'Jan', last_name: 'Kowalski', welcome_seen: true});
    expect(result!.personal).toEqual({id: 1, user_id: 1, first_name: 'Jan', last_name: 'Kowalski', birth_date: '2000-01-01', gender: 'Male',avatar:null});
  });
  it('signs the access token with a 5 minute and the refresh token with a 7 day lifetime', async () => {
    const {service, accountService, personalService} = makeDeps();
    accountService.findUserWithCredentials.mockResolvedValue({id: 1, password: await bcrypt.hash('secret123', 4), status: 'verified'});
    personalService.getPersonal.mockResolvedValue(personalRow);
    const result = await service.signIn({email: 'a@b.com', password: 'secret123'});
    const access = jwt.decode(result!.accessToken) as any;
    const refresh = jwt.decode(result!.refreshToken) as any;
    expect(access.exp - access.iat).toBe(5 * 60);
    expect(refresh.exp - refresh.iat).toBe(7 * 24 * 60 * 60);
  });
  it('does not accept a token signed with the wrong secret', async () => {
    const {service, accountService, personalService} = makeDeps();
    accountService.findUserWithCredentials.mockResolvedValue({id: 1, password: await bcrypt.hash('secret123', 4), status: 'verified'});
    personalService.getPersonal.mockResolvedValue(personalRow);
    const result = await service.signIn({email: 'a@b.com', password: 'secret123'});
    expect(() => jwt.verify(result!.accessToken, REFRESH_SECRET)).toThrow();
  });
});

const registerData = {
  personal: {first_name: 'Jan', last_name: 'Kowalski',username:'Cieplykolo123' ,living_place: 'Warsaw', gender: 'Male', birth_date: '2000-01-01'},
  account: {email: 'new@Example.com ', password: 'secret123', repassword: 'secret123'},
} as any;

describe('AuthService.signUp', () => {
  it('creates the account, personal data and verification code in one transaction', async () => {
    const {service, accountService, personalService, codeService, emailer, transactionRunner, connection} = makeDeps();
    accountService.isUserExist.mockResolvedValue(false);
    accountService.insertUser.mockResolvedValue(12);
    personalService.insertPersonal.mockResolvedValue(true);
    codeService.insertCode.mockResolvedValue(true);
    await expect(service.signUp(registerData)).resolves.toBe(true);
    expect(transactionRunner.run).toHaveBeenCalledTimes(1);
    expect(accountService.insertUser).toHaveBeenCalledWith({email:'new@Example.com ', password: 'secret123', status: 'unverified'}, connection);
    expect(personalService.insertPersonal).toHaveBeenCalledWith(expect.objectContaining({user_id: 12, first_name: 'Jan', last_name: 'Kowalski'}), connection);

    const codeDto = codeService.insertCode.mock.calls[0][0];
    expect(codeDto).toMatchObject({type: 'verification', attempts: 0});
    expect(codeDto.code).toMatch(/^[a-zA-Z0-9]{6}$/);
    expect(codeDto.expires_at).toBeGreaterThan(Date.now());
    expect(emailer.send).toHaveBeenCalledTimes(1);
    expect(emailer.send.mock.calls[0][3]).toBe('new@example.com');
  });
  it('sends the confirmation code that was stored', async () => {
    const {service, accountService, personalService, codeService, emailer} = makeDeps();
    accountService.isUserExist.mockResolvedValue(false);
    accountService.insertUser.mockResolvedValue(12);
    personalService.insertPersonal.mockResolvedValue(true);
    await service.signUp(registerData);
    const code = codeService.insertCode.mock.calls[0][0].code;
    expect(emailer.send.mock.calls[0][2]).toContain(code);
  });
  it('for an existing e-mail resolves true, creates nothing and sends only the "account exists" notice', async () => {
    const {service, accountService, personalService, codeService, emailer, transactionRunner} = makeDeps();
    accountService.isUserExist.mockResolvedValue(true);
    await expect(service.signUp(registerData)).resolves.toBe(true);
    expect(transactionRunner.run).not.toHaveBeenCalled();
    expect(accountService.insertUser).not.toHaveBeenCalled();
    expect(personalService.insertPersonal).not.toHaveBeenCalled();
    expect(codeService.insertCode).not.toHaveBeenCalled();
    expect(emailer.send).toHaveBeenCalledTimes(1);
    const [subject, , text, to] = emailer.send.mock.calls[0]!;
    expect(subject).toMatch(/already|tried/i);
    expect(text).toMatch(/already exists/i);
    expect(to).toBe('new@example.com');
  });
  it('rejects when the account could not be inserted', async () => {
    const {service, accountService, emailer} = makeDeps();
    accountService.isUserExist.mockResolvedValue(false);
    accountService.insertUser.mockResolvedValue(null);
    await expect(service.signUp(registerData)).rejects.toMatchObject({message: 'Failed to create an account!', code: 400});
    expect(emailer.send).not.toHaveBeenCalled();
  });
  it('rejects when personal data could not be saved', async () => {
    const {service, accountService, personalService, emailer} = makeDeps();
    accountService.isUserExist.mockResolvedValue(false);
    accountService.insertUser.mockResolvedValue(3);
    personalService.insertPersonal.mockResolvedValue(false);
    await expect(service.signUp(registerData)).rejects.toMatchObject({message: 'Failed to save personal data'});
    expect(emailer.send).not.toHaveBeenCalled();
  });
});

describe('AuthService.signNewToken', () => {
  it('signs an access token valid for 5 minutes', () => {
    const {service} = makeDeps();
    const token = service.signNewToken(4, 'access');
    const decoded = jwt.verify(token, ACCESS_SECRET) as any;
    expect(decoded).toMatchObject({id: 4, tokenType: 'access'});
    expect(decoded.exp - decoded.iat).toBe(5 * 60);
  });
  it('signs a refresh token valid for 7 days with the refresh secret', () => {
    const {service} = makeDeps();
    const token = service.signNewToken(4, 'refresh');
    const decoded = jwt.verify(token, REFRESH_SECRET) as any;
    expect(decoded).toMatchObject({id: 4, tokenType: 'refresh'});
    expect(decoded.exp - decoded.iat).toBe(7 * 24 * 60 * 60);
  });
});

describe('AuthService.isAuthorized', () => {
  it('returns null when the account does not exist', async () => {
    const {service, accountService, personalService} = makeDeps();
    accountService.findUserById.mockResolvedValue(null);
    personalService.getPersonal.mockResolvedValue(personalRow);
    await expect(service.isAuthorized(1)).resolves.toBeNull();
  });
  it('returns null when personal data does not exist', async () => {
    const {service, accountService, personalService} = makeDeps();
    accountService.findUserById.mockResolvedValue({id: 1});
    personalService.getPersonal.mockResolvedValue(null);
    await expect(service.isAuthorized(1)).resolves.toBeNull();
  });
  it('returns only id and names', async () => {
    const {service, accountService, personalService} = makeDeps();
    accountService.findUserById.mockResolvedValue({id: 1, password: 'hash', email: 'a@b.com',username:'Cieplykolo123'});
    personalService.getPersonal.mockResolvedValue(personalRow);
    await expect(service.isAuthorized(1)).resolves.toEqual({id: 1, first_name: 'Jan', last_name: 'Kowalski',username:'Cieplykolo123', avatar:null});
  });
});
