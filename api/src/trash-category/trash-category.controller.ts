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
import { TrashCategoryService } from './trash-category.service.js';
import { CreateTrashCategoryDto } from './dto/create-trash-category.dto.js';
import { UpdateTrashCategoryDto } from './dto/update-trash-category.dto.js';
import { SearchTrashCategoryDto } from './dto/search-trash-category.dto.js';

/**
 * TrashCategoryController — Exposes CRUD endpoints for managing trash categories.
 */
@Controller('trash-categories')
export class TrashCategoryController {
  constructor(private readonly trashCategoryService: TrashCategoryService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Body() dto: CreateTrashCategoryDto,
    @CurrentUser() user: RequestUser,
  ) {
    return this.trashCategoryService.create(dto, user);
  }

  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.trashCategoryService.findAll(query);
  }

  @Post('search')
  search(@Body() body: SearchTrashCategoryDto) {
    return this.trashCategoryService.search(body);
  }

  @Get(':uuid')
  findOne(@Param('uuid', ParseUUIDPipe) uuid: string) {
    return this.trashCategoryService.findOne(uuid);
  }

  @Patch(':uuid')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @Body() dto: UpdateTrashCategoryDto,
    @CurrentUser() user: RequestUser,
  ) {
    return this.trashCategoryService.update(uuid, dto, user);
  }

  @Delete(':uuid')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  remove(
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.trashCategoryService.remove(uuid, user.uuid);
  }
}
