import { forwardRef, Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module.ts';
import { AuthModule } from '../auth/auth.module.ts';
import { ChatProfilesController } from './chat-profiles.controller.ts';
import { ChatProfilesService } from './chat-profiles.service.ts';

@Module({
  imports: [PrismaModule, forwardRef(() => AuthModule)],
  controllers: [ChatProfilesController],
  providers: [ChatProfilesService],
  exports: [ChatProfilesService],
})
export class ChatProfilesModule {}
