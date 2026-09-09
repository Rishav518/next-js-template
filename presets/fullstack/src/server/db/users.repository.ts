import 'server-only';

import type { User } from '@/types/auth';
import type { UserRecord } from './schema';
import { nextId, ready, store } from './store';

/**
 * The boundary between stored and exposed data. `passwordHash` exists on
 * `UserRecord` and not on `User`, so anything that goes through this function
 * is safe to send to a client.
 */
function toUser(record: UserRecord): User {
  const { passwordHash: _passwordHash, ...user } = record;
  return user;
}

export interface CreateUserInput {
  email: string;
  name: string;
  passwordHash: string;
  role?: User['role'];
}

export const usersRepository = {
  async findById(id: string): Promise<User | null> {
    await ready();
    const record = store.users.get(id);
    return record ? toUser(record) : null;
  },

  /** Includes the password hash. Only `auth` should call this. */
  async findRecordByEmail(email: string): Promise<UserRecord | null> {
    await ready();
    const needle = email.toLowerCase();
    for (const record of store.users.values()) {
      if (record.email.toLowerCase() === needle) return record;
    }
    return null;
  },

  async existsByEmail(email: string): Promise<boolean> {
    return (await this.findRecordByEmail(email)) !== null;
  },

  async create({
    email,
    name,
    passwordHash,
    role = 'user',
  }: CreateUserInput): Promise<User> {
    await ready();
    const record: UserRecord = {
      id: nextId(),
      email: email.toLowerCase(),
      name,
      role,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    store.users.set(record.id, record);
    return toUser(record);
  },

  async updatePasswordHash(id: string, passwordHash: string): Promise<void> {
    await ready();
    const record = store.users.get(id);
    if (record) store.users.set(id, { ...record, passwordHash });
  },

  async list(): Promise<User[]> {
    await ready();
    return [...store.users.values()].map(toUser);
  },
};
