import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

@Injectable()
export class IpGuard implements CanActivate {
  private readonly allowedIps = ['127.0.0.1', '::1', '192.168.0.10'];

  canActivate(context: ExecutionContext): boolean {
    const { ip } = context.switchToHttp().getRequest();
    console.log({ ip });
    return true;
  }
}
