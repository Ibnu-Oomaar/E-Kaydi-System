import { Module } from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import { UsersController } from '@app/users/user.controller';
import {UsersService} from '@app/users/user.service'
import {UserEntity} from '@app/users/user.entity'


@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}