import { SetMetadata } from '@nestjs/common';
import { ROLE } from '../interfaces/role.js';

export const Roles = (...roles: ROLE[]) => SetMetadata('roles', roles);
