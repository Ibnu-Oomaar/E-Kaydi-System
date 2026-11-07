import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as argon2 from 'argon2';

@Injectable()
export class Hash_passwordSecurity {
  // hash password

  async hashPassword(password: string): Promise<string> {
    try {
      return await argon2.hash(password, {
        type: argon2.argon2id,
      });
    } catch (error) {
      throw new InternalServerErrorException('Oops!, something went wrong');
    }
  }

  //verifying password

  async verifyPassword(
    password: string,
    hashPassword: string,
  ): Promise<Boolean> {
    try {
      return await argon2.verify(hashPassword, password);
    } catch (error) {
      throw new InternalServerErrorException('Oops!, something went wrong');
    }
  }
}
