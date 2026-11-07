import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '@app/users/user.entity';
import { BusinessEntity } from '@app/businesses/business.entity';
import { BusinessesController } from '@app/businesses/business.controller';
import { BusinessesService } from '@app/businesses/business.service';
import { UsersModule } from '@app/users/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([BusinessEntity, UserEntity]),
    UsersModule,
  ],
  controllers: [BusinessesController],
  providers: [BusinessesService],
})
export class BusinessesModule {}