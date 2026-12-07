import { Injectable, NotFoundException } from '@nestjs/common';
import { LoggerService } from './user.logger.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class UserService {
  constructor(private readonly logger: LoggerService) {}
  private users: User[] = [
    { id: 1, name: 'John Doe', email: 'John@example.com' },
    { id: 2, name: 'Adrian', email: 'John@example.com' },
    { id: 3, name: 'Daniel', email: 'John@example.com' },
    { id: 4, name: 'Kitae', email: 'John@example.com' },
  ];

  findAllUsers(name: string = '') {
    this.logger.log('Hello world');

    return this.users.filter((user) => user.name.toLowerCase().includes(name));
  }

  findOneUser(id: number) {
    this.logger.log('findOneUser');
    const user = this.users.find((user) => user.id === id) ?? null;

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  createUser(dto: CreateUserDto) {
    this.logger.log('createUser');

    const newUser = { ...dto, email: '', id: this.users.length + 1 };
    this.users.push(newUser);

    return newUser;
  }

  updateUser(id: number, dto: UpdateUserDto) {
    this.logger.log('updateUser');

    const index = this.users.findIndex((user) => user.id === id);
    this.users[index] = { ...this.users[index], ...dto };

    return this.users[index];
  }

  deleteUser(id: number) {
    this.logger.log('deleteUser');

    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) return null;

    const [deleted] = this.users.splice(index, 1);

    return deleted;
  }
}
