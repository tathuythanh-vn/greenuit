import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  BaseCrudService,
  SoftDeletableDelegate,
} from '../common/services/base-crud.service.js';
import { CreateLocationDto } from './dto/create-location.dto.js';
import { UpdateLocationDto } from './dto/update-location.dto.js';
import { SearchLocationDto } from './dto/search-location.dto.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface.js';
import { Location } from '../../generated/prisma/client.js';
import type { RequestUser } from '../auth/interfaces/request-user.interface.js';

/**
 * LocationService — Handles CRUD operations for locations.
 */
@Injectable()
export class LocationService extends BaseCrudService<Location> {
  protected readonly delegate: SoftDeletableDelegate<Location>;
  protected readonly entityName = 'Location';

  constructor(private readonly prisma: PrismaService) {
    super();
    // Bind the Prisma location delegate for base CRUD operations
    this.delegate = this.prisma.location;
  }

  /**
   * Create a new location record, setting the creator from the authenticated user.
   * @returns The newly created Location entity.
   */
  async create(dto: CreateLocationDto, user: RequestUser): Promise<Location> {
    // Persist the new location with creator tracking
    const location = await this.prisma.location.create({
      data: {
        name: dto.name,
        description: dto.description ?? null,
        address: dto.address,
        latitude: dto.latitude,
        longitude: dto.longitude,
        createdBy: user.uuid,
      },
    });

    return location;
  }

  /**
   * Retrieve a paginated list of active locations.
   * @returns PaginatedResponse containing Location items.
   */
  async findAll(
    query: PaginationQueryDto,
  ): Promise<PaginatedResponse<Location>> {
    return this.findActivePaginated(query);
  }

  /**
   * Search locations by multiple fields (name, description, address) with pagination.
   * All provided fields are combined with AND logic, each using case-insensitive partial match.
   * @returns PaginatedResponse containing matching Location items.
   */
  async search(dto: SearchLocationDto): Promise<PaginatedResponse<Location>> {
    // Build extra where conditions from provided search fields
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

    if (dto.address) {
      extraWhere.address = { contains: dto.address, mode: 'insensitive' };
    }

    // Fetch paginated results with search filters
    return this.findActivePaginated(dto, extraWhere);
  }

  /**
   * Retrieve a single active location by UUID.
   * @returns The Location entity if found and not soft-deleted.
   */
  async findOne(uuid: string): Promise<Location> {
    return this.findActiveOne(uuid);
  }

  /**
   * Update an existing location's fields.
   * Ownership permission has been removed; only admin can edit (including status).
   * @returns The updated Location entity.
   */
  async update(
    uuid: string,
    dto: UpdateLocationDto,
    user: RequestUser,
  ): Promise<Location> {
    // Build update payload
    const data: Record<string, unknown> = {
      name: dto.name,
      description: dto.description ?? '',
      updatedBy: user.uuid,
      updatedAt: new Date(),
    };

    // Apply partial update
    const updated = await this.prisma.location.update({
      where: { uuid },
      data,
    });

    return updated;
  }

  /**
   * Soft-delete a location. Admin only.
   * @returns The soft-deleted Location entity.
   */
  async remove(uuid: string, userUuid: string): Promise<Location> {
    return this.softRemove(uuid, userUuid);
  }
}
