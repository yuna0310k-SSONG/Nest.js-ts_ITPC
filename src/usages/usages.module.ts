import { Module } from '@nestjs/common';
import { UsagesService } from './usages.service';
import { UsagesController } from './usages.controller';
import { Usages } from './entities/usage.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Computers } from 'src/computers/entities/computer.entity';
import { Guests } from 'src/guests/entities/guest.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Usages, Computers, Guests])],
  controllers: [UsagesController],
  providers: [UsagesService],
})
export class UsagesModule {}
