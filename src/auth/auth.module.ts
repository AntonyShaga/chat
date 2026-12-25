import { forwardRef, Module } from '@nestjs/common';

import { AuthClientService } from './auth-client.service.ts';
import { AuthController } from './auth.controller.ts';
import { ChatProfilesModule } from '../chat-profiles/chat-profiles.module.ts';

@Module({
  imports: [forwardRef(() => ChatProfilesModule)],
  controllers: [AuthController],
  providers: [AuthClientService],
  exports: [AuthClientService],
})
export class AuthModule {}
