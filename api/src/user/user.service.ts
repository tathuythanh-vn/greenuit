import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface.js';
import { buildPaginatedResponse } from '../common/helpers/pagination.helper.js';
import type { RequestUser } from '../auth/interfaces/request-user.interface.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { SearchUserDto } from './dto/search-user.dto.js';

export interface UserPublic {
  uuid: string;
  email: string;
  name: string;
  avatar: string | null;
  totalPoints: number;
  role: string;
  roleUuid: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * UserService — Handles user management operations (CRUD + search).
 * Responses are always sanitised (never return passwordHash).
 */
@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  private toPublicUser(user: {
    uuid: string;
    email: string;
    name: string;
    avatar: string | null;
    totalPoints: bigint;
    roleUuid: string;
    createdAt: Date;
    updatedAt: Date;
    role: { name: string };
  }): UserPublic {
    return {
      uuid: user.uuid,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
      totalPoints: Number(user.totalPoints),
      role: user.role.name,
      roleUuid: user.roleUuid,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async findAll(
    query: PaginationQueryDto,
  ): Promise<PaginatedResponse<UserPublic>> {
    const where = { deletedAt: null as Date | null };

    const [totalItem, items] = await Promise.all([
      this.prisma.user.count({ where }),
      this.prisma.user.findMany({
        where,
        skip: (query.page - 1) * query.page_size,
        take: query.page_size,
        orderBy: { createdAt: 'desc' },
        include: { role: true },
      }),
    ]);

    return buildPaginatedResponse(
      items.map((u) => this.toPublicUser(u)),
      totalItem,
      query.page,
      query.page_size,
    );
  }

  async search(dto: SearchUserDto): Promise<PaginatedResponse<UserPublic>> {
    const where: Record<string, unknown> = { deletedAt: null };

    if (dto.email) {
      where.email = { contains: dto.email, mode: 'insensitive' };
    }
    if (dto.name) {
      where.name = { contains: dto.name, mode: 'insensitive' };
    }
    if (dto.roleUuid) {
      where.roleUuid = dto.roleUuid;
    }

    const [totalItem, items] = await Promise.all([
      this.prisma.user.count({ where }),
      this.prisma.user.findMany({
        where,
        skip: (dto.page - 1) * dto.page_size,
        take: dto.page_size,
        orderBy: { createdAt: 'desc' },
        include: { role: true },
      }),
    ]);

    return buildPaginatedResponse(
      items.map((u) => this.toPublicUser(u)),
      totalItem,
      dto.page,
      dto.page_size,
    );
  }

  async findOne(uuid: string): Promise<UserPublic> {
    const user = await this.prisma.user.findFirst({
      where: { uuid, deletedAt: null },
      include: { role: true },
    });

    if (!user) {
      throw new NotFoundException(`User with uuid "${uuid}" not found`);
    }

    return this.toPublicUser(user);
  }

  async update(
    uuid: string,
    dto: UpdateUserDto,
    actor: RequestUser,
  ): Promise<UserPublic> {
    await this.findOne(uuid);

    const updated = await this.prisma.user.update({
      where: { uuid },
      data: {
        name: dto.name,
        avatar: dto.avatar,
        roleUuid: dto.roleUuid,
        updatedBy: actor.uuid,
        updatedAt: new Date(),
      },
      include: { role: true },
    });

    return this.toPublicUser(updated);
  }

  async remove(uuid: string, actorUuid: string): Promise<UserPublic> {
    await this.findOne(uuid);

    const deleted = await this.prisma.user.update({
      where: { uuid },
      data: { deletedAt: new Date(), updatedBy: actorUuid },
      include: { role: true },
    });

    return this.toPublicUser(deleted);
  }
}
