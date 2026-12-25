import { createParamDecorator, ExecutionContext } from '@nestjs/common';
// eslint-disable-next-line max-len
import { AccessTokenPayload } from '../../interfaces/access-token-payload.interface';

export const CurrentUser = createParamDecorator(
  (data: keyof AccessTokenPayload | undefined, context: ExecutionContext) => {
    const request = context.switchToHttp().getRequest<{
      user: AccessTokenPayload;
    }>();

    const user = request.user;

    return data ? user[data] : user;
  },
);
