import { Injectable } from '@nestjs/common';
import { UserDto } from './dto/users.dto';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: 'boom',
      type: 'normal',
    },
    {
      id: 2,
      name: 'baam',
      type: 'celebrity',
    },
  ];

  getAllUsers() {
    return this.users;
  }

  getUser(id: number) {
    const user = this.users.find((user) => user.id === id);
    if (!user) throw new Error('User not found');
    return user;
  }

  addUser(user: UserDto) {
    const id = Date.now();
    this.users.push({ id, ...user });
    return this.getUser(id);
  }
}
