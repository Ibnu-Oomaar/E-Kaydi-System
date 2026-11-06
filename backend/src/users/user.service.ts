import {
  Injectable,
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { UserEntity } from '../users/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUsersDto } from '@app/users/Dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  // register logic service

  async registerUser(createUsersDto: CreateUsersDto): Promise<UserEntity> {
    try {
      const { first_name, last_name, email, password, confirm_password } =
        createUsersDto;

      //conditions
      if (password !== confirm_password) {
        throw new BadRequestException('Oops!, this password is incorrect');
      }

      // checking email is taken or available

      const userByEmail = await this.userRepository.findOne({
        where: {
          email: email.trim().toLowerCase(),
        },
      });

      //conditions
      if (userByEmail) {
        throw new ConflictException(
          'Oops!, sorry this email is already in use',
        );
      }

      // hashing password
      // We will connect HashingService from security folder here.

      throw new InternalServerErrorException(
        'Password security is not configured yet',
      );
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof ConflictException ||
        error instanceof InternalServerErrorException
      ) {
        throw error;
      }

      throw new InternalServerErrorException(
        'Oops!, something went wrong with register user',
      );
    }
  }
}
