import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller.ts';
import { PrismaModule } from './prisma/prisma.module.ts';
import { ChatProfilesModule } from './chat-profiles/chat-profiles.module.ts';
import { RoomsModule } from './rooms/rooms.module.ts';
import { MessagesModule } from './messages/messages.module.ts';
import { InvitationsModule } from './invitations/invitations.module.ts';
import { AuthModule } from './auth/auth.module.ts';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    PrismaModule,
    ChatProfilesModule,
    RoomsModule,
    MessagesModule,
    InvitationsModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
