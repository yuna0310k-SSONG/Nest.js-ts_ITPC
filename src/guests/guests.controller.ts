import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { GuestsService } from './guests.service';
import { CreateGuestDto } from './dto/create-guest.dto';
import { TestGuard } from 'src/common/guard/test.guard';
import { SecretcodeGuard } from 'src/common/guard/secretcode.guard';
import { IpGuard } from 'src/common/guard/ip.guard';
import { TimeGuard } from 'src/common/guard/time.guard';

@Controller('guests')
export class GuestsController {
  constructor(private readonly guestsService: GuestsService) {}

  @Post()
  create(@Body() createGuestDto: CreateGuestDto) {
    return this.guestsService.create(createGuestDto);
  }

  @Get()
  @UseGuards(SecretcodeGuard, IpGuard, TimeGuard)
  findAll() {
    return this.guestsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.guestsService.findOne(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.guestsService.remove(+id);
  }
}
