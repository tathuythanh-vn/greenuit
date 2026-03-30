import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

/**
 * PrismaService — Provides a global, injectable Prisma client for database access.
 * Extends PrismaClient with NestJS lifecycle hooks to manage the DB connection.
 */
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    // PostgreSQL connection string from environment
    const connectionString = process.env.DATABASE_URL;
    super({ adapter: new PrismaPg({ connectionString }) });
  }

  /**
   * Open the database connection when the module initialises.
   */
  async onModuleInit() {
    await this.$connect();
  }

  /**
   * Close the database connection when the application shuts down.
   */
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
