import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class LocalAuthGuard extends AuthGuard('local') {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const password = request?.body?.password;

    if (password === undefined || password === null || password === '') {
      throw new UnauthorizedException({ message: 'Password must be provided' });
    }

    return super.canActivate(context);
  }
}
