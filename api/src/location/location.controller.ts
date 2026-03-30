import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { LocationService } from './location.service.js';
import { CreateLocationDto } from './dto/create-location.dto.js';
import { UpdateLocationDto } from './dto/update-location.dto.js';
import { SearchLocationDto } from './dto/search-location.dto.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import type { RequestUser } from '../auth/interfaces/request-user.interface.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';

/**
 * LocationController — Exposes CRUD endpoints for managing locations.
 * Ownership permission has been removed; read endpoints are public,
 * write endpoints require authentication and are role-based (admin).
 */
@Controller('locations')
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  /**
   * Create a new location. Requires authentication.
   * @returns The created Location entity.
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreateLocationDto, @CurrentUser() user: RequestUser) {
    return this.locationService.create(dto, user);
  }

  /**
   * List locations with pagination.
   * @returns PaginatedResponse of Location entities.
   */
  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.locationService.findAll(query);
  }

  /**
   * Search locations by fields (name, description, address) via body params.
   * @returns PaginatedResponse of matching Location entities.
   */
  @Post('search')
  search(@Body() body: SearchLocationDto) {
    return this.locationService.search(body);
  }

  /**
   * Get a single location by UUID.
   * @returns The Location entity.
   */
  @Get(':uuid')
  findOne(@Param('uuid', ParseUUIDPipe) uuid: string) {
    return this.locationService.findOne(uuid);
  }

  /**
   * Update a location's fields. Requires authentication.
   * Admin only (ownership permission removed). Status can only be changed by admin.
   * @returns The updated Location entity.
   */
  @Patch(':uuid')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @Body() dto: UpdateLocationDto,
    @CurrentUser() user: RequestUser,
  ) {
    return this.locationService.update(uuid, dto, user);
  }

  /**
   * Soft-delete a location. Requires authentication. Admin only.
   * @returns The soft-deleted Location entity.
   */
  @Delete(':uuid')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  remove(
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.locationService.remove(uuid, user.uuid);
  }
}
