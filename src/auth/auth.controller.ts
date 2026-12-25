import {
  Controller,
  Get,
  Headers as NestHeaders,
  UnauthorizedException,
} from '@nestjs/common';

import {AuthClientService} from "./auth-client.service.ts";
import {ChatProfilesService} from "../chat-profiles/chat-profiles.service.ts";

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authClientService: AuthClientService,
    private readonly chatProfilesService: ChatProfilesService,
  ) {}

  @Get('me')
  async getCurrentUser(@NestHeaders('authorization') authorization?: string) {
    const match = /^Bearer\s+(\S+)$/i.exec(authorization?.trim() ?? '');

    if (!match) {
      throw new UnauthorizedException('Bearer access token is required');
    }

    const authUser = await this.authClientService.getCurrentUser(match[1]);

    const chatProfile = await this.chatProfilesService.create({
      authUserId: authUser.id,
      displayName: authUser.name,
      email: authUser.email ?? undefined,
      phone: authUser.phone ?? undefined,
    });

    return chatProfile;
  }
}
