import { Module } from '@nestjs/common';

import { MessagesModule } from '../messages/messages.module.ts';
import { PrismaModule } from '../prisma/prisma.module.ts';
import { InvitationsController } from './invitations.controller.ts';
import { InvitationsService } from './invitations.service.ts';

@Module({
  imports: [PrismaModule, MessagesModule],
  controllers: [InvitationsController],
  providers: [InvitationsService],
})
export class InvitationsModule {}
