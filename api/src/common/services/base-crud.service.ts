import { NotFoundException } from '@nestjs/common';
import { PaginationQueryDto } from '../dto/pagination-query.dto.js';
import { PaginatedResponse } from '../interfaces/paginated-response.interface.js';
import { buildPaginatedResponse } from '../helpers/pagination.helper.js';

/**
 * Minimal contract for a Prisma model delegate that supports soft-delete operations.
 * Every Prisma model delegate (e.g. prisma.location, prisma.campaign) satisfies this shape.
 */
export interface SoftDeletableDelegate<T> {
  findFirst(args: { where: Record<string, unknown> }): Promise<T | null>;
  findMany(args: {
    where: Record<string, unknown>;
    skip: number;
    take: number;
    orderBy: Record<string, string>;
  }): Promise<T[]>;
  count(args: { where: Record<string, unknown> }): Promise<number>;
  update(args: {
    where: Record<string, unknown>;
    data: Record<string, unknown>;
  }): Promise<T>;
}

/**
 * BaseCrudService — Abstract base service providing reusable soft-delete-aware
 * CRUD helpers. Extend this in every feature service to get `findActiveOne`,
 * `findActivePaginated`, and `softRemove` for free.
 *
 * Subclasses must set `delegate` (the Prisma model delegate) and `entityName`
 * (used in error messages).
 */
export abstract class BaseCrudService<T> {
  /** Prisma model delegate (e.g. this.prisma.location) */
  protected abstract readonly delegate: SoftDeletableDelegate<T>;

  /** Human-readable entity name for error messages (e.g. "Location") */
  protected abstract readonly entityName: string;

  /**
   * Find a single active (non-deleted) record by UUID.
   * @returns The entity if found and not soft-deleted.
   */
  async findActiveOne(uuid: string): Promise<T> {
    // Query with soft-delete filter at DB level
    const record = await this.delegate.findFirst({
      where: { uuid, deletedAt: null },
    });

    if (!record) {
      throw new NotFoundException(
        `${this.entityName} with uuid "${uuid}" not found`,
      );
    }

    return record;
  }

  /**
   * Retrieve a paginated list of active (non-deleted) records.
   * @returns PaginatedResponse with items and pagination metadata.
   */
  async findActivePaginated(
    query: PaginationQueryDto,
    extraWhere: Record<string, unknown> = {},
    orderBy: Record<string, string> = { createdAt: 'desc' },
  ): Promise<PaginatedResponse<T>> {
    // Merge soft-delete filter with any extra conditions
    const where = { deletedAt: null, ...extraWhere };

    // Count total and fetch current page in parallel
    const [totalItem, items] = await Promise.all([
      this.delegate.count({ where }),
      this.delegate.findMany({
        where,
        skip: (query.page - 1) * query.page_size,
        take: query.page_size,
        orderBy,
      }),
    ]);

    return buildPaginatedResponse(
      items,
      totalItem,
      query.page,
      query.page_size,
    );
  }

  /**
   * Soft-delete a record by setting its deletedAt timestamp.
   * @returns The soft-deleted entity.
   */
  async softRemove(uuid: string, userUuid: string): Promise<T> {
    // Ensure the record exists and is active
    await this.findActiveOne(uuid);

    // Set deletedAt to current timestamp
    const deleted = await this.delegate.update({
      where: { uuid },
      data: { deletedAt: new Date(), updatedBy: userUuid },
    });

    return deleted;
  }
}
