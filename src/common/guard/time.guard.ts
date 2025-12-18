import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

@Injectable()
export class TimeGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    // 13:05 (1시 5분)부터 13:15 (1시 15분) 사이만 허용
    if (currentHour === 13 && currentMinute >= 5 && currentMinute <= 15) {
      return true;
    }

    throw new ForbiddenException(`지금은 접근할 수 없습니다 (허용 시간: 오후 1시 5분 ~ 1시 15분)`);
  }
}
