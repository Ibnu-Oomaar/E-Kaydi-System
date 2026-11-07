import {
    Controller,
    Post,
    Patch,
    Delete,
    Get,
    Body,
    Req,
    HttpCode,
    Param,
    HttpStatus,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';
import { UseGuards } from '@nestjs/common';

import {UpdateUsersDto} from '@app/users/Dto/update-user.dto';
import {CreateUsersDto} from '@app/users/Dto/create-user.dto';
import {LoginUsersDto} from '@app/users/Dto/login-user.dto';
import {ChangePasswordDto} from '@app/users/Dto/change-password.dto';
import {UsersService} from '@app/users/user.service';
import { AuthenticatedRequest, JwtAuthGuard } from '@app/users/guards/jwt-auth.guard';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {
    }

    //register users logic
    @Post('register')
    @HttpCode(HttpStatus.CREATED)
    @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    registerUser(@Body() createUsersDto: CreateUsersDto) {
        return this.usersService.registerUser(createUsersDto);
    }

    //login users logic

    @Post('login')
    @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    login(@Body() loginUsersDto: LoginUsersDto) {
        return this.usersService.login(loginUsersDto);
    }

    // Get profile currents logic

    @Get('profile')
    @HttpCode(HttpStatus.OK)
    @UseGuards(JwtAuthGuard)
    getProfile(@Req() req: AuthenticatedRequest) {
        return this.usersService.getProfile(req.user.id);
    }

    @Get(':id')
    @HttpCode(HttpStatus.OK)
    @UseGuards(JwtAuthGuard)
    getUserById(
        @Param('id') id: string,
        @Req() req: AuthenticatedRequest,
    ) {
        return this.usersService.getUserById(id, req.user.id);
    }

    @Post('change-password')
    @HttpCode(HttpStatus.NO_CONTENT)
    @UseGuards(JwtAuthGuard)
    @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    changePassword(
        @Req() req: AuthenticatedRequest,
        @Body() changePasswordDto: ChangePasswordDto,
    ) {
        return this.usersService.changePassword(req.user.id, changePasswordDto);
    }

    //update user information logic

    @Patch(':id')
    @HttpCode(HttpStatus.OK)
    @UseGuards(JwtAuthGuard)
    updateProfile(
        @Param('id') id: string,
        @Req() req: AuthenticatedRequest,
        @Body() updateUsersDto: UpdateUsersDto,
    ) {
        return this.usersService.update(id, req.user.id, updateUsersDto);
    }

    // delete user information
    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @HttpCode(HttpStatus.NO_CONTENT)
    deleteUser(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
        return this.usersService.delete(id, req.user.id);
    }
}
