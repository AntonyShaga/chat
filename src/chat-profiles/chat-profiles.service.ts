import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.ts';
import { CreateChatProfileDto } from './dto/create-chat-profile.dto.ts';
import { UpdateChatProfileDto } from './dto/update-chat-profile.dto.ts';

@Injectable()
export class ChatProfilesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateChatProfileDto) {
    const email = data.email?.trim().toLowerCase();
    const phone = data.phone?.trim();

    if (Boolean(email) === Boolean(phone)) {
      throw new BadRequestException(
        'Provide exactly one identifier: email or phone',
      );
    }

    const profile = await this.prisma.chatProfile.upsert({
      where: {
        authUserId: data.authUserId,
      },
      update: {},
      create: {
        authUserId: data.authUserId,
        displayName: data.displayName.trim(),
        avatarUrl: data.avatarUrl,
        email,
        phone,
      },
    });

    return {
      ...profile,
      identifier: profile.email ?? profile.phone,
    };
  }

  async update(id: string, data: UpdateChatProfileDto) {
    const profile = await this.prisma.chatProfile.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      select: {
        id: true,
      },
    });

    if (!profile) {
      throw new NotFoundException('Chat profile not found');
    }

    return this.prisma.chatProfile.update({
      where: {
        id,
      },
      data: {
        displayName: data.displayName.trim(),
      },
    });
  }

  async findByAuthUserId(authUserId: string) {
    const profile = await this.prisma.chatProfile.findUnique({
      where: {
        authUserId,
        deletedAt: null,
      },
      omit: {
        email: false,
        phone: false,
      },
    });

    if (!profile) {
      throw new NotFoundException('Chat profile not found');
    }

    return profile;
  }

  findAll(search?: string) {
    const normalizedSearch = search?.trim();

    return this.prisma.chatProfile.findMany({
      where: {
        deletedAt: null,
        displayName: normalizedSearch
          ? {
              contains: normalizedSearch,
              mode: 'insensitive',
            }
          : undefined,
      },
      select: {
        id: true,
        displayName: true,
        avatarUrl: true,
      },
      orderBy: {
        displayName: 'asc',
      },
      take: 20,
    });
  }

  async findOne(id: string) {
    const profile = await this.prisma.chatProfile.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!profile) {
      throw new NotFoundException('Chat profile not found');
    }

    return profile;
  }
}
