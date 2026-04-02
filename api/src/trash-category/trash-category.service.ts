import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  BaseCrudService,
  SoftDeletableDelegate,
} from '../common/services/base-crud.service.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface.js';
import type { RequestUser } from '../auth/interfaces/request-user.interface.js';
import { TrashCategory } from '../../generated/prisma/client.js';
import { CreateTrashCategoryDto } from './dto/create-trash-category.dto.js';
import { UpdateTrashCategoryDto } from './dto/update-trash-category.dto.js';
import { SearchTrashCategoryDto } from './dto/search-trash-category.dto.js';

/**
 * TrashCategoryService — Handles CRUD operations for trash categories.
 */
@Injectable()
export class TrashCategoryService extends BaseCrudService<TrashCategory> {
  protected readonly delegate: SoftDeletableDelegate<TrashCategory>;
  protected readonly entityName = 'TrashCategory';

  constructor(private readonly prisma: PrismaService) {
    super();
    this.delegate = this.prisma.trashCategory;
  }

  async create(
    dto: CreateTrashCategoryDto,
    user: RequestUser,
  ): Promise<TrashCategory> {
    return this.prisma.trashCategory.create({
      data: {
        name: dto.name,
        description: dto.description ?? null,
        createdBy: user.uuid,
      },
    });
  }

  async findAll(
    query: PaginationQueryDto,
  ): Promise<PaginatedResponse<TrashCategory>> {
    return this.findActivePaginated(query);
  }

  async search(
    dto: SearchTrashCategoryDto,
  ): Promise<PaginatedResponse<TrashCategory>> {
    const extraWhere: Record<string, unknown> = {};

    if (dto.name) {
      extraWhere.name = { contains: dto.name, mode: 'insensitive' };
    }
    if (dto.description) {
      extraWhere.description = {
        contains: dto.description,
        mode: 'insensitive',
      };
    }

    return this.findActivePaginated(dto, extraWhere);
  }

  async findOne(uuid: string): Promise<TrashCategory> {
    return this.findActiveOne(uuid);
  }

  async update(
    uuid: string,
    dto: UpdateTrashCategoryDto,
    user: RequestUser,
  ): Promise<TrashCategory> {
    const data: Record<string, unknown> = {
      name: dto.name,
      description: dto.description,
      updatedBy: user.uuid,
      updatedAt: new Date(),
    };

    return this.prisma.trashCategory.update({
      where: { uuid },
      data,
    });
  }

  async remove(uuid: string, userUuid: string): Promise<TrashCategory> {
    return this.softRemove(uuid, userUuid);
  }
}
