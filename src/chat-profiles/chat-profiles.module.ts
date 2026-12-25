import { forwardRef, Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { ChatProfilesController } from './chat-profiles.controller';
import { ChatProfilesService } from './chat-profiles.service';

@Module({
  imports: [PrismaModule, forwardRef(() => AuthModule)],
  controllers: [ChatProfilesController],
  providers: [ChatProfilesService],
  exports: [ChatProfilesService],
})
export class ChatProfilesModule {}
