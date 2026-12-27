import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { User } from './entities/user.entity.js';
import { userService } from './users.service.js';

describe('UsersService', () => {
  let service: userService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        userService,
        { provide: getModelToken(User.name), useValue: { create: vi.fn() } },
      ],
    }).compile();

    service = module.get<userService>(userService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
