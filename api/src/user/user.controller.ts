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
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { SearchUserDto } from './dto/search-user.dto.js';
import { AuthService } from '../auth/auth.service.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { ROLE } from '../auth/interfaces/role.js';
import { RolesGuard } from '../auth/guards/role.guard.js';

/**
 * UserController — Exposes user management endpoints.
 * All endpoints require authentication to avoid leaking user data.
 */
@Controller('users')
@UseGuards(JwtAuthGuard)
@Roles(ROLE.ADMIN)
@UseGuards(RolesGuard)
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService,
  ) {}

  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.authService.signup(dto);
  }

  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.userService.findAll(query);
  }

  @Post('search')
  search(@Body() body: SearchUserDto) {
    return this.userService.search(body);
  }

  @Get(':uuid')
  findOne(@Param('uuid', ParseUUIDPipe) uuid: string) {
    return this.userService.findOne(uuid);
  }

  @Patch(':uuid')
  update(
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @Body() dto: UpdateUserDto,
    @CurrentUser() user: RequestUser,
  ) {
    return this.userService.update(uuid, dto, user);
  }

  @Delete(':uuid')
  @HttpCode(HttpStatus.OK)
  remove(
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.userService.remove(uuid, user.uuid);
  }
}
