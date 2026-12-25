import { IsUUID } from 'class-validator';

import { CreateMessageDto } from './create-message.dto.ts';

export class SendMessageEventDto extends CreateMessageDto {
  @IsUUID()
  roomId: string;
}
