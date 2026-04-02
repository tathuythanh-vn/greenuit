import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { RequestUser } from '../auth/interfaces/request-user.interface.js';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto.js';
import { CollectionPointService } from './collection-point.service.js';
import { CreateCollectionPointDto } from './dto/create-collection-point.dto.js';
import { UpdateCollectionPointDto } from './dto/update-collection-point.dto.js';
import { SearchCollectionPointDto } from './dto/search-collection-point.dto.js';

/**
 * CollectionPointController — Exposes CRUD endpoints for managing collection points.
 */
@Controller('collection-points')
export class CollectionPointController {
  constructor(
    private readonly collectionPointService: CollectionPointService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Body() dto: CreateCollectionPointDto,
    @CurrentUser() user: RequestUser,
  ) {
    return this.collectionPointService.create(dto, user);
  }

  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.collectionPointService.findAll(query);
  }

  @Post('search')
  search(@Body() body: SearchCollectionPointDto) {
    return this.collectionPointService.search(body);
  }

  @Get(':uuid')
  findOne(@Param('uuid', ParseUUIDPipe) uuid: string) {
    return this.collectionPointService.findOne(uuid);
  }

  @Patch(':uuid')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @Body() dto: UpdateCollectionPointDto,
    @CurrentUser() user: RequestUser,
  ) {
    return this.collectionPointService.update(uuid, dto, user);
  }

  @Delete(':uuid')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  remove(
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.collectionPointService.remove(uuid, user.uuid);
  }
}
