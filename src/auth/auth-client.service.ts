import {
  BadGatewayException,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthUserDto } from './dto/auth-user.dto/auth-user.dto.ts';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isNullableString(value: unknown): value is string | null {
  return value === null || typeof value === 'string';
}

@Injectable()
export class AuthClientService {
  private readonly apiUrl: string;

  constructor() {
    const apiUrl = process.env.AUTH_API_URL;

    if (!apiUrl) {
      throw new Error('AUTH_API_URL is required');
    }

    this.apiUrl = apiUrl.replace(/\/+$/, '');
  }

  async getCurrentUser(accessToken: string): Promise<AuthUserDto> {
    let response: Response;

    try {
      response = await fetch(`${this.apiUrl}/users/me`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: 'application/json',
        },
        redirect: 'error',
        signal: AbortSignal.timeout(5_000),
      });
    } catch {
      throw new ServiceUnavailableException(
        'Authentication service is unavailable',
      );
    }

    if (response.status === 401) {
      throw new UnauthorizedException('Access token is invalid or expired');
    }

    if (!response.ok) {
      throw new BadGatewayException(
        'Authentication service could not return the user',
      );
    }

    let user: unknown;

    try {
      user = await response.json();
    } catch {
      throw new BadGatewayException(
        'Authentication service returned invalid JSON',
      );
    }

    if (
        !isRecord(user) ||
        typeof user.id !== 'string' ||
        !user.id ||
        typeof user.name !== 'string' ||
        !isNullableString(user.email) ||
        !isNullableString(user.phone) ||
        !isNullableString(user.emailVerifiedAt) ||
        typeof user.isTfaEnabled !== 'boolean' ||
        typeof user.createdAt !== 'string'
    ) {
      throw new BadGatewayException(
          'Authentication service returned an invalid user',
      );
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      emailVerifiedAt: user.emailVerifiedAt,
      isTfaEnabled: user.isTfaEnabled,
      createdAt: user.createdAt,
    };
  }
}
