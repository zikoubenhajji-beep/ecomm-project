import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { userService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Controller('users')
@ApiTags('users')
export class UsersController {
  constructor(private readonly usersService: userService) {}

  @Post()
  @ApiOperation({ summary: 'Create a user' })
  @ApiCreatedResponse({ description: 'The user was created' })
  create(@Body() body: CreateUserDto) {
    return this.usersService.create(body);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user by ID' })
  @ApiOkResponse({ description: 'The requested user' })
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }
}

