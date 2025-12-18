import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { Users } from './entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users]), // ⭐ 반드시 필요
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // AuthModule에서 쓰면 필요
})
export class UsersModule {}
