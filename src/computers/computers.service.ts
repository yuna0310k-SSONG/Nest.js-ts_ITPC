import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Computers } from './entities/computer.entity';
import { CreateComputerDto } from './dto/create-computer.dto';

@Injectable()
export class ComputersService {
  constructor(
    @InjectRepository(Computers)
    private computersRepository: Repository<Computers>,
  ) {}

  async create(createComputerDto: CreateComputerDto) {
    const newComputer = this.computersRepository.create(createComputerDto);
    return await this.computersRepository.save(newComputer);
  }

  async findAll() {
    return await this.computersRepository.find();
  }

  async findOne(id: number) {
    const computer = await this.computersRepository.findOneBy({ id });
    if (!computer) {
      throw new NotFoundException(`컴퓨터 ID ${id}를 찾을 수 없습니다`);
    }
    return computer;
  }

  async remove(id: number) {
    const computer = await this.findOne(id);
    await this.computersRepository.remove(computer);
    return { message: `컴퓨터 ID ${id}가 삭제되었습니다` };
  }
}
