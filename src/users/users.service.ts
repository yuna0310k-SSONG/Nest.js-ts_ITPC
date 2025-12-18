import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Users } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
  ) {}

  // CREATE (회원가입)
  async create(createUserDto: CreateUserDto) {
    const { email, pw } = createUserDto;

    // 이메일 중복 체크
    const exists = await this.usersRepository.findOne({
      where: { email },
    });
    if (exists) {
      throw new ConflictException('이미 존재하는 이메일입니다.');
    }

    // 비밀번호 암호화
    const hashedPw = await bcrypt.hash(pw, 10);
    const user = this.usersRepository.create({
      email,
      pw: hashedPw,
    });

    await this.usersRepository.save(user);

    return {
      id: user.id,
      email: user.email,
    };
  }

  // READ ALL
  async findAll() {
    return this.usersRepository.find({
      select: ['id', 'email'],
    });
  }

  // READ ONE
  async findOne(id: number) {
    const user = await this.usersRepository.findOne({
      where: { id },
      select: ['id', 'email'],
    });

    if (!user) {
      throw new NotFoundException('유저를 찾을 수 없습니다.');
    }

    return user;
  }

  // UPDATE (비밀번호 변경)
  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('유저를 찾을 수 없습니다.');
    }

    if (updateUserDto.pw) {
      user.pw = await bcrypt.hash(updateUserDto.pw, 10);
    }

    await this.usersRepository.save(user);
    return '수정 완료';
  }

  // DELETE
  async remove(id: number) {
    const result = await this.usersRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('유저를 찾을 수 없습니다.');
    }
    return '삭제 완료';
  }
}
