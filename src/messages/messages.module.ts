import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module.ts';
import { MessagesController } from './messages.controller.ts';
import { MessagesService } from './messages.service.ts';
import { ChatGateway } from './chat.gateway.ts';

@Module({
  imports: [PrismaModule],
  controllers: [MessagesController],
  providers: [MessagesService, ChatGateway],
  exports: [MessagesService, ChatGateway],
})
export class MessagesModule {}
