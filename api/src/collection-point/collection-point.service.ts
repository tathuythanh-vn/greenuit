import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  BaseCrudService,
  SoftDeletableDelegate,
} from '../common/services/base-crud.service.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface.js';
import type { RequestUser } from '../auth/interfaces/request-user.interface.js';
import { CollectionPoint } from '../../generated/prisma/client.js';
import { CreateCollectionPointDto } from './dto/create-collection-point.dto.js';
import { UpdateCollectionPointDto } from './dto/update-collection-point.dto.js';
import { SearchCollectionPointDto } from './dto/search-collection-point.dto.js';

/**
 * CollectionPointService — Handles CRUD operations for collection points.
 */
@Injectable()
export class CollectionPointService extends BaseCrudService<CollectionPoint> {
  protected readonly delegate: SoftDeletableDelegate<CollectionPoint>;
  protected readonly entityName = 'CollectionPoint';

  constructor(private readonly prisma: PrismaService) {
    super();
    this.delegate = this.prisma.collectionPoint;
  }

  async create(
    dto: CreateCollectionPointDto,
    user: RequestUser,
  ): Promise<CollectionPoint> {
    return this.prisma.collectionPoint.create({
      data: {
        locationUuid: dto.locationUuid,
        name: dto.name,
        description: dto.description ?? null,
        startTime: new Date(dto.startTime * 1000),
        endTime: new Date(dto.endTime * 1000),
        createdBy: user.uuid,
      },
    });
  }

  async findAll(
    query: PaginationQueryDto,
  ): Promise<PaginatedResponse<CollectionPoint>> {
    return this.findActivePaginated(query);
  }

  async search(
    dto: SearchCollectionPointDto,
  ): Promise<PaginatedResponse<CollectionPoint>> {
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
    if (dto.locationUuid) {
      extraWhere.locationUuid = dto.locationUuid;
    }
    if (dto.status) {
      extraWhere.status = dto.status;
    }

    return this.findActivePaginated(dto, extraWhere);
  }

  async findOne(uuid: string): Promise<CollectionPoint> {
    return this.findActiveOne(uuid);
  }

  async update(
    uuid: string,
    dto: UpdateCollectionPointDto,
    user: RequestUser,
  ): Promise<CollectionPoint> {
    const data: Record<string, unknown> = {
      locationUuid: dto.locationUuid,
      name: dto.name,
      description: dto.description,
      startTime:
        dto.startTime !== undefined
          ? new Date(dto.startTime * 1000)
          : undefined,
      endTime:
        dto.endTime !== undefined ? new Date(dto.endTime * 1000) : undefined,
      status: dto.status,
      updatedBy: user.uuid,
      updatedAt: new Date(),
    };

    return this.prisma.collectionPoint.update({
      where: { uuid },
      data,
    });
  }

  async remove(uuid: string, userUuid: string): Promise<CollectionPoint> {
    return this.softRemove(uuid, userUuid);
  }
}
