import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Staffs } from './entities/staff.entity';
import { CreateStaffDto } from './dto/create-staff.dto';

@Injectable()
export class StaffsService {
  constructor(
    @InjectRepository(Staffs)
    private staffsRepository: Repository<Staffs>,
  ) {}

  async create(createStaffDto: CreateStaffDto) {
    const staff = this.staffsRepository.create(createStaffDto);
    return await this.staffsRepository.save(staff);
  }

  async findAll() {
    return await this.staffsRepository.find();
  }

  async findOne(id: number) {
    const staff = await this.staffsRepository.findOneBy({ id });
    if (!staff) {
      throw new NotFoundException(`직원 ID ${id}를 찾을 수 없습니다`);
    }
    return staff;
  }

  async remove(id: number) {
    const staff = await this.findOne(id);
    await this.staffsRepository.remove(staff);
    return { message: `직원 ID ${id}가 삭제되었습니다` };
  }
}
