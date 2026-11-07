import {
  CanActivate,
  ExecutionContext,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Request } from 'express';
import * as jwt from 'jsonwebtoken';
import { Repository } from 'typeorm';
import { UserEntity } from '@app/users/user.entity';

export interface AuthenticatedRequest extends Request {
  user: {
    id: string;
  };
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authorization = request.headers.authorization;
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new InternalServerErrorException(
        'JWT_SECRET is not configured',
      );
    }

    if (!authorization?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Bearer token is required');
    }

    let payload: string | jwt.JwtPayload;

    try {
      payload = jwt.verify(authorization.slice(7), secret);
    } catch (error) {
      if (
        error instanceof jwt.JsonWebTokenError ||
        error instanceof jwt.NotBeforeError
      ) {
        throw new UnauthorizedException('Invalid or expired access token');
      }

      throw error;
    }

    if (
      typeof payload !== 'object' ||
      payload === null ||
      typeof payload.sub !== 'string'
    ) {
      throw new UnauthorizedException('Invalid access token');
    }

    const user = await this.userRepository.findOne({
      where: { id: payload.sub, is_active: true },
      select: { id: true },
    });

    if (!user) {
      throw new UnauthorizedException('User account is not active');
    }

    request.user = { id: user.id };
    return true;
  }
}
