import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { ChatProfilesService } from './chat-profiles.service.ts';
import { CreateChatProfileDto } from './dto/create-chat-profile.dto.ts';
import { SearchChatProfilesQueryDto } from './dto/search-chat-profiles-query.dto.ts';
import { UpdateChatProfileDto } from './dto/update-chat-profile.dto.ts';
import { AccessTokenGuard } from '../auth/guards/access-token.guard.ts';
import { CurrentUser } from '../auth/decorators/current-user.decorator.ts';

@Controller('chat-profiles')
export class ChatProfilesController {
  constructor(private readonly chatProfilesService: ChatProfilesService) {}

  @Post()
  create(@Body() data: CreateChatProfileDto) {
    return this.chatProfilesService.create(data);
  }

  @Get('me')
  @UseGuards(AccessTokenGuard)
  getCurrentProfile(@CurrentUser('sub') authUserId: string) {
    return this.chatProfilesService.findByAuthUserId(authUserId);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.chatProfilesService.findOne(id);
  }

  @Get()
  findAll(@Query() query: SearchChatProfilesQueryDto) {
    return this.chatProfilesService.findAll(query.search);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: UpdateChatProfileDto,
  ) {
    return this.chatProfilesService.update(id, data);
  }
}
