import {
  Controller,
  Post,
  Patch,
  Delete,
  Get,
  Body,
  Req,
} from '@nestjs/common';

import { UpdateUsersDto } from '@app/users/Dto/update-user.dto';
import { CreateUsersDto } from '@app/users/Dto/create-user.dto';
import { LoginUsersDto } from '@app/users/Dto/login-user.dto';
import { UsersService } from '@app/users/user.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  //register users logic
  @Post('register')
  registerUser(@Body() createUsersDto: CreateUsersDto) {
    return this.usersService.registerUser(createUsersDto);
  }

  //login users logic

  @Post('login')
  login(@Body() loginUsersDto: LoginUsersDto) {
    return this.usersService.login(loginUsersDto);
  }

  // Get profile currents logic

  @Get('profile')
  getProfile(@Req() req: any) {
    return this.usersService.getProfile(req.user.id);
  }

  //update user information logic

  @Patch(':id')
  update(@Body() updateUsersDto: UpdateUsersDto) {
    return this.usersService.update(updateUsersDto);
  }
}
