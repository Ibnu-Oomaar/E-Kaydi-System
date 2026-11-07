import {
  Injectable,
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { UserEntity } from '../users/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { CreateUsersDto } from '@app/users/Dto/create-user.dto';
import { LoginUsersDto } from '@app/users/Dto/login-user.dto';
import { UpdateUsersDto } from '@app/users/Dto/update-user.dto';
import { ChangePasswordDto } from '@app/users/Dto/change-password.dto';
import { UserResponseInterface } from '@app/users/types/userResponse.interface';
import { Hash_passwordSecurity } from '@app/security/hash_password.security';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly hash_passwordSecurity: Hash_passwordSecurity,
  ) {}

  // register logic service

  async registerUser(
    createUsersDto: CreateUsersDto,
  ): Promise<UserResponseInterface> {
    const { first_name, last_name, email, password, confirm_password } =
      createUsersDto;

    if (password !== confirm_password) {
      throw new BadRequestException('Passwords do not match');
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await this.userRepository.findOne({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      throw new ConflictException('This email is already in use');
    }

    const user = this.userRepository.create({
      first_name,
      last_name,
      email: normalizedEmail,
      password: await this.hash_passwordSecurity.hashPassword(password),
    });

    try {
      return this.toUserResponse(await this.userRepository.save(user));
    } catch (error) {
      if (this.isDuplicateEmailError(error)) {
        throw new ConflictException('This email is already in use');
      }

      throw error;
    }
  }

  async login(loginUsersDto: LoginUsersDto): Promise<never> {
    const user = await this.userRepository.findOne({
      where: { email: loginUsersDto.email.trim().toLowerCase() },
    });

    if (
      !user ||
      !user.is_active ||
      !(await this.hash_passwordSecurity.verifyPassword(
        loginUsersDto.password,
        user.password,
      ))
    ) {
      throw new UnauthorizedException('Invalid email or password');
    }

    throw new ServiceUnavailableException(
      'Login is unavailable because JWT signing configuration is not configured',
    );
  }

  async getProfile(id: string): Promise<UserResponseInterface> {
    const user = await this.userRepository.findOne({
      where: { id, is_active: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.toUserResponse(user);
  }

  async getUserById(
    id: string,
    authenticatedUserId: string,
  ): Promise<UserResponseInterface> {
    if (id !== authenticatedUserId) {
      throw new ForbiddenException('You can only view your own account');
    }

    return this.getProfile(id);
  }

  async changePassword(
    id: string,
    changePasswordDto: ChangePasswordDto,
  ): Promise<void> {
    const user = await this.userRepository.findOne({
      where: { id, is_active: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (
      !(await this.hash_passwordSecurity.verifyPassword(
        changePasswordDto.current_password,
        user.password,
      ))
    ) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    if (changePasswordDto.new_password !== changePasswordDto.confirm_new_password) {
      throw new BadRequestException('New passwords do not match');
    }

    user.password = await this.hash_passwordSecurity.hashPassword(
      changePasswordDto.new_password,
    );
    await this.userRepository.save(user);
  }

  async update(
    id: string,
    authenticatedUserId: string,
    updateUsersDto: UpdateUsersDto,
  ): Promise<UserResponseInterface> {
    if (id !== authenticatedUserId) {
      throw new UnauthorizedException('You can only update your own account');
    }

    const user = await this.userRepository.findOne({
      where: { id, is_active: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const normalizedEmail = updateUsersDto.email.trim().toLowerCase();
    const existingUser = await this.userRepository.findOne({
      where: { email: normalizedEmail },
    });

    if (existingUser && existingUser.id !== id) {
      throw new ConflictException('This email is already in use');
    }

    const emailChanged = user.email !== normalizedEmail;
    user.first_name = updateUsersDto.first_name;
    user.last_name = updateUsersDto.last_name;
    user.email = normalizedEmail;
    if (emailChanged) {
      user.is_verified = false;
    }

    try {
      return this.toUserResponse(await this.userRepository.save(user));
    } catch (error) {
      if (this.isDuplicateEmailError(error)) {
        throw new ConflictException('This email is already in use');
      }

      throw error;
    }
  }

  async delete(id: string, authenticatedUserId: string): Promise<void> {
    if (id !== authenticatedUserId) {
      throw new UnauthorizedException('You can only deactivate your own account');
    }

    const user = await this.userRepository.findOne({
      where: { id, is_active: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.is_active = false;
    await this.userRepository.save(user);
  }

  private toUserResponse(user: UserEntity): UserResponseInterface {
    return {
      id: user.id,
      firstName: user.first_name,
      lastName: user.last_name,
      email: user.email,
      is_verified: user.is_verified,
      is_active: user.is_active,
      createdAt: user.created_at,
      updatedAt: user.updated_at,
    };
  }

  private isDuplicateEmailError(error: unknown): boolean {
    if (
      !(error instanceof QueryFailedError) ||
      typeof error.driverError !== 'object' ||
      error.driverError === null ||
      !('code' in error.driverError)
    ) {
      return false;
    }

    return error.driverError.code === '23505';
  }
}
