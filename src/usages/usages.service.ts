import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usages } from './entities/usage.entity';
import { CreateUsageDto } from './dto/create-usage.dto';
import { Computers } from 'src/computers/entities/computer.entity';
import { Guests } from 'src/guests/entities/guest.entity';

@Injectable()
export class UsagesService {
  constructor(
    @InjectRepository(Usages)
    private usagesRepository: Repository<Usages>,

    @InjectRepository(Computers)
    private computersRepository: Repository<Computers>,

    @InjectRepository(Guests)
    private guestsRepository: Repository<Guests>,
  ) {}

  async create(dto: CreateUsageDto) {
    const guest = await this.guestsRepository.findOneBy({ id: dto.guestId });
    const computer = await this.computersRepository.findOneBy({
      id: dto.computerId,
    });

    if (!guest || !computer) {
      throw new NotFoundException('해당 컴퓨터나 손님을 찾을 수 없습니다');
    }

    const usage = this.usagesRepository.create({
      guest,
      computer,
    });

    return await this.usagesRepository.save(usage);
  }

  async findAll() {
    return await this.usagesRepository.find({
      relations: ['computer', 'guest'], // 연관된 컴퓨터와 손님 정보까지 포함
    });
  }

  async findOne(id: number) {
    const usage = await this.usagesRepository.findOne({
      where: { id },
      relations: ['computer', 'guest'],
    });
    if (!usage) {
      throw new NotFoundException(`사용 기록 ID ${id}를 찾을 수 없습니다`);
    }
    return usage;
  }

  async remove(id: number) {
    const usage = await this.findOne(id);
    await this.usagesRepository.remove(usage);
    return { message: `사용 기록 ID ${id}가 삭제되었습니다` };
  }
}
