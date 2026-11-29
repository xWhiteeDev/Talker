import {type ResultSetHeader, type ExecuteValues, type Pool, type RowDataPacket} from 'mysql2/promise';
import type {IAccountRepository, AccountRow, AccountInsertDTO, AccountUpdateDTO} from './types.js';
import type {TExecutor} from '../../database/helper/transactionRunner.js';

export class AccountRepository implements IAccountRepository {
  constructor(private pool: Pool) {
  }
  async findWithCredentials(email: string): Promise<AccountRow | null> {
    const [[result]] = await this.pool.query<AccountRow[]>('SELECT * FROM accounts WHERE email=:email LIMIT 1', {email});
    return result ?? null;
  }
  async findById(id: number): Promise<AccountRow | null> {
    const [[result]] = await this.pool.query<AccountRow[]>('SELECT * FROM accounts WHERE id=:id LIMIT 1', {id});
    return result ?? null;
  }
  async findByUsername(username: string): Promise<AccountRow | null> {
    const [[result]] = await this.pool.query<AccountRow[]>('SELECT * FROM accounts WHERE username=:username LIMIT 1', {username});
    return result ?? null;
  }
  async isUsernameTaken(username: string): Promise<boolean> {
    const query = 'SELECT 1 FROM accounts WHERE username=:username LIMIT 1';
    const [result] = await this.pool.query<[]>(query, {username});
    return result.length > 0;
  }
  async isExist(email: string): Promise<boolean> {
    const [result] = await this.pool.query<RowDataPacket[]>('SELECT 1 FROM accounts WHERE email=:email LIMIT 1', {email});
    return result.length > 0;
  }
  async isVerified(email: string): Promise<boolean> {
    const [result] = await this.pool.query<RowDataPacket[]>("SELECT 1 FROM accounts WHERE email=:email AND status='verified' LIMIT 1", {email});
    return result.length > 0;
  }
  async insert(data: AccountInsertDTO, executor: TExecutor = this.pool): Promise<number> {
    const [result] = await executor.execute<ResultSetHeader>(
      'INSERT INTO accounts (email,password,username,status) VALUES (:email,:password,:username,:status)', {...data},
    );
    return result.insertId;
  }
  async update(data: AccountUpdateDTO, executor: TExecutor = this.pool): Promise<boolean> {
    const allowedKeys: (keyof AccountUpdateDTO)[] = ['password', 'status', 'welcome_seen', 'username'];
    const queries: string[] = [];
    const queryValues = {} as Record<keyof AccountUpdateDTO | 'email', unknown>;

    let key: keyof AccountUpdateDTO;
    for (key in data) {
      if (!allowedKeys.includes(key) || data[key] == null) continue;
      queries.push(`${key}=:${key}`);
      queryValues[key] = data[key];
    }
    queryValues['email'] = data.email;
    if (queries.length == 0) return false;
    const fullQueryPart = queries.join(',');
    const [result] = await executor.execute<ResultSetHeader>(
      `UPDATE accounts SET ${fullQueryPart} WHERE email=:email`,
      queryValues as Record<keyof AccountUpdateDTO | 'email', ExecuteValues>,
    );
    return result.affectedRows > 0;
  }
  async delete(email: string, executor: TExecutor = this.pool): Promise<boolean> {
    const [result] = await executor.execute<ResultSetHeader>('DELETE FROM accounts WHERE email=:email', {email: email});
    return result.affectedRows > 0;
  }
}
