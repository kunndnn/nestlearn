import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { UserDto } from './dto/users.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get()
  getAllUsers() {
    return this.userService.getAllUsers();
  }

  @Get(':id')
  getUsers(@Param('id', ParseIntPipe) id: number) {
    try {
      return this.userService.getUser(id);
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }

  @Post()
  addUser(@Body() user: UserDto) {
    return this.userService.addUser(user);
  }
}
