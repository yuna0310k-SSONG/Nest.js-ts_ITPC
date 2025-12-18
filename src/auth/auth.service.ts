import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { LoginUserDto } from './dto/login-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users) private usersRepository: Repository<Users>,
    private jwtService: JwtService,
  ) {}

  async login(loginUserDto: LoginUserDto) {
    const user = await this.validateUser(loginUserDto);
    const token = this.generateToken();
    return token;
  }
  async validateUser(loginUserDto: LoginUserDto) {
    const { email, pw } = loginUserDto;

    // 이메일로 유저 조회 (pw 포함)
    const user = await this.usersRepository.findOne({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('로그인 실패');
    }

    // 비밀번호 비교
    const isMatch = await bcrypt.compare(pw, user.pw);
    if (!isMatch) {
      throw new UnauthorizedException('로그인 실패');
    }

    // 로그인 성공
    return user;
  }
  generateToken() {
    return this.jwtService.sign({ name: 'arombake', main: 'mochi' }, { expiresIn: '2m', secret: 'yum' });
  }
}
