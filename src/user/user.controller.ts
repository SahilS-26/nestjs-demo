import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Controller('user')
export class UserController {
  @Get()
  getUser(@Query('name') name: string) {
    const users = [
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'Adrian' },
    ];

    if (name) {
      return users.filter(
        (user) => user.name.toLowerCase() === name.toLowerCase(),
      );
    }

    return users;
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    const users = [
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'Adrian' },
    ];

    if (id) {
      return users.filter((user) => user.id.toString() === id);
    }

    return users;
  }

  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    return { data: createUserDto, message: 'User Created successfully' };
  }

  @Put(':id')
  updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return {
      data: { id, ...updateUserDto },
      message: 'User updated successfully',
    };
  }
}
