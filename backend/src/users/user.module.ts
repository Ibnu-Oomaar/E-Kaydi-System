import { Module } from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import 'ts-node/register/transpile-only';
import { UsersController } from '@app/users/user.controller';
import {UsersService} from '@app/users/user.service'
import {UserEntity} from '@app/users/user.entity'
import { Hash_passwordSecurity } from '@app/security/hash_password.security';
import { JwtAuthGuard } from '@app/users/guards/jwt-auth.guard';


@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity]),
  ],
  controllers: [UsersController],
  providers: [UsersService, Hash_passwordSecurity, JwtAuthGuard],
  exports: [JwtAuthGuard],
})
export class UsersModule {}