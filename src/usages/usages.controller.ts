import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { UsagesService } from './usages.service';
import { CreateUsageDto } from './dto/create-usage.dto';

@Controller('usages')
export class UsagesController {
  constructor(private readonly usagesService: UsagesService) {}

  @Post()
  create(@Body() createUsageDto: CreateUsageDto) {
    return this.usagesService.create(createUsageDto);
  }

  @Get()
  findAll() {
    return this.usagesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usagesService.findOne(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usagesService.remove(+id);
  }
}
