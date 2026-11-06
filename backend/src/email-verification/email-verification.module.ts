import { Module } from '@nestjs/common';
import { EmailVerificationTokenEntity } from '@app/email-verification/email-verification-token.entity';
import {EmailVerificationController} from './email-verification.controller';
import {EmailVerificationService} from './email-verification.service';
import {TypeOrmModule} from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([EmailVerificationTokenEntity])],
  controllers: [EmailVerificationController],
  providers: [EmailVerificationService],
})
export class EmailVerificationModule {}