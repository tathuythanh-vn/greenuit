import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  BaseCrudService,
  SoftDeletableDelegate,
} from '../common/services/base-crud.service.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface.js';
import type { RequestUser } from '../auth/interfaces/request-user.interface.js';
import { Campaign } from '../../generated/prisma/client.js';
import { CreateCampaignDto } from './dto/create-campaign.dto.js';
import { UpdateCampaignDto } from './dto/update-campaign.dto.js';
import { SearchCampaignDto } from './dto/search-campaign.dto.js';

/**
 * CampaignService — Handles CRUD operations for campaigns.
 */
@Injectable()
export class CampaignService extends BaseCrudService<Campaign> {
  protected readonly delegate: SoftDeletableDelegate<Campaign>;
  protected readonly entityName = 'Campaign';

  constructor(private readonly prisma: PrismaService) {
    super();
    this.delegate = this.prisma.campaign;
  }

  async create(dto: CreateCampaignDto, user: RequestUser): Promise<Campaign> {
    return this.prisma.campaign.create({
      data: {
        name: dto.name,
        description: dto.description ?? null,
        startTime: new Date(dto.startTime * 1000),
        endTime: new Date(dto.endTime * 1000),
        locationUuid: dto.locationUuid,
        rewardPoints: dto.rewardPoints ?? undefined,
        qrCodeToken: dto.qrCodeToken ?? null,
        createdBy: user.uuid,
      },
    });
  }

  async findAll(
    query: PaginationQueryDto,
  ): Promise<PaginatedResponse<Campaign>> {
    return this.findActivePaginated(query);
  }

  async search(dto: SearchCampaignDto): Promise<PaginatedResponse<Campaign>> {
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

  async findOne(uuid: string): Promise<Campaign> {
    return this.findActiveOne(uuid);
  }

  async update(
    uuid: string,
    dto: UpdateCampaignDto,
    user: RequestUser,
  ): Promise<Campaign> {
    const data: Record<string, unknown> = {
      name: dto.name,
      description: dto.description,
      startTime:
        dto.startTime !== undefined
          ? new Date(dto.startTime * 1000)
          : undefined,
      endTime:
        dto.endTime !== undefined ? new Date(dto.endTime * 1000) : undefined,
      locationUuid: dto.locationUuid,
      rewardPoints: dto.rewardPoints,
      status: dto.status,
      qrCodeToken: dto.qrCodeToken,
      updatedBy: user.uuid,
      updatedAt: new Date(),
    };

    return this.prisma.campaign.update({
      where: { uuid },
      data,
    });
  }

  async remove(uuid: string, userUuid: string): Promise<Campaign> {
    return this.softRemove(uuid, userUuid);
  }
}
