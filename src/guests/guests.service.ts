import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Guests } from './entities/guest.entity';
import { CreateGuestDto } from './dto/create-guest.dto';

@Injectable()
export class GuestsService {
  constructor(
    @InjectRepository(Guests)
    private guestsRepository: Repository<Guests>,
  ) {}

  async create(createGuestDto: CreateGuestDto) {
    const guest = this.guestsRepository.create(createGuestDto);
    return await this.guestsRepository.save(guest);
  }

  async findAll() {
    return await this.guestsRepository.find();
  }

  async findOne(id: number) {
    const guest = await this.guestsRepository.findOneBy({ id });
    if (!guest) {
      throw new NotFoundException(`손님 ID ${id}를 찾을 수 없습니다`);
    }
    return guest;
  }

  async remove(id: number) {
    const guest = await this.findOne(id);
    await this.guestsRepository.remove(guest);
    return { message: `손님 ID ${id}가 삭제되었습니다` };
  }
}
