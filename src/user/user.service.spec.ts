import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { vi } from 'vitest';
import * as bcrypt from 'bcryptjs';
import { UserService } from './user.service.js';
import { User } from './dto/user.schema.js';

describe('UserService', () => {
  let service: UserService;
  const password = 'test-password-123';
  const create = vi.fn(async (userData: { password: string }) => ({
    _id: 'user-id',
    email: 'user@example.com',
    username: 'sample-user',
    phone_number: '1234567890',
    createdAt: new Date(),
    ...userData,
  }));

  beforeEach(async () => {
    create.mockClear();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: getModelToken(User.name),
          useValue: {
            findOne: () => ({ exec: () => Promise.resolve(null) }),
            create,
          },
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('hashes the password before saving and does not return it', async () => {
    const result = await service.register({
      email: 'user@example.com',
      username: 'sample-user',
      phone_number: '1234567890',
      password,
      confirm_password: password,
    });

    const savedPassword = create.mock.calls[0][0].password;
    expect(savedPassword).not.toBe(password);
    expect(await bcrypt.compare(password, savedPassword)).toBe(true);
    expect(result.user).not.toHaveProperty('password');
  });
});
