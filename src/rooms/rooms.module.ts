import { Module } from '@nestjs/common';

import { MessagesModule } from '../messages/messages.module.ts';
import { PrismaModule } from '../prisma/prisma.module.ts';
import { RoomsController } from './rooms.controller.ts';
import { RoomsService } from './rooms.service.ts';

@Module({
  imports: [PrismaModule, MessagesModule],
  controllers: [RoomsController],
  providers: [RoomsService],
})
export class RoomsModule {}
