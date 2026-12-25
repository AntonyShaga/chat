import { forwardRef, Module } from '@nestjs/common';

import { AuthClientService } from './auth-client.service';
import { AuthController } from './auth.controller';
import { ChatProfilesModule } from '../chat-profiles/chat-profiles.module';

@Module({
  imports: [forwardRef(() => ChatProfilesModule)],
  controllers: [AuthController],
  providers: [AuthClientService],
  exports: [AuthClientService],
})
export class AuthModule {}
