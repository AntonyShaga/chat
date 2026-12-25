import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request as ExpressRequest } from 'express';

import { AuthClientService } from '../auth-client.service.ts';
import { AuthUserDto } from '../dto/auth-user.dto/auth-user.dto.ts';

@Injectable()
export class AccessTokenGuard implements CanActivate {
  constructor(private readonly authClientService: AuthClientService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context
      .switchToHttp()
      .getRequest<ExpressRequest & { user?: AuthUserDto & { sub: string } }>();

    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Access token is required');
    }

    const user = await this.authClientService.getCurrentUser(token);

    request.user = {
      ...user,
      sub: user.id,
    };

    return true;
  }

  private extractTokenFromHeader(request: ExpressRequest): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];

    return type?.toLowerCase() === 'bearer' ? token : undefined;
  }
}
