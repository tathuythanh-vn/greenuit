import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { SignupDto } from './dto/signup.dto.js';
import { LoginDto } from './dto/login.dto.js';

// Role name assigned to new users during signup
const DEFAULT_ROLE_NAME = 'USER';

// Cost factor for bcrypt password hashing
const BCRYPT_ROUNDS = 10;

/**
 * AuthService — Handles user registration, login, profile retrieval,
 * and JWT token generation.
 */
@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Register a new user with email, password, and name.
   * @returns Object containing the created user profile and JWT access token.
   */
  async signup(dto: SignupDto) {
    // Check if email is already registered
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException('Email already registered');
    }

    // Assign default USER role (create if it doesn't exist yet)
    const role = await this.getOrCreateDefaultRole();

    // Hash the plaintext password
    const passwordHash = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);

    // Persist new user record with hashed password and role
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        passwordHash,
        name: dto.name,
        avatar: dto?.avatar ?? null,
        roleUuid: role.uuid,
      },
      include: { role: true },
    });

    // Generate JWT and return auth payload
    const tokens = this.generateTokens(user.uuid, user.email);

    return {
      user: {
        uuid: user.uuid,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        role: user.role.name,
      },
      ...tokens,
    };
  }

  /**
   * Authenticate user by email and password.
   * @returns Object containing the user profile and JWT access token.
   */
  async login(dto: LoginDto) {
    // Look up user by email (include role for response)
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      include: { role: true },
    });

    // Reject if user not found or soft-deleted
    if (!user || user.deletedAt) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Verify password against stored hash
    const isPasswordValid = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Generate JWT and return auth payload
    const tokens = this.generateTokens(user.uuid, user.email);

    return {
      user: {
        uuid: user.uuid,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        role: user.role.name,
      },
      ...tokens,
    };
  }

  /**
   * Fetch the full profile for a given user UUID.
   * @returns User profile object including total points and role name.
   */
  async getProfile(userUuid: string) {
    // Fetch user with role relation
    const user = await this.prisma.user.findUnique({
      where: { uuid: userUuid },
      include: { role: true },
    });

    // Reject if user not found or soft-deleted
    if (!user || user.deletedAt) {
      throw new UnauthorizedException('User not found');
    }

    return {
      uuid: user.uuid,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
      totalPoints: Number(user.totalPoints),
      role: user.role.name,
    };
  }

  /**
   * Create a signed JWT access token for the given user.
   * @returns Object containing the accessToken string.
   */
  private generateTokens(userUuid: string, email: string) {
    // JWT payload with subject (user UUID) and email claim
    const payload = { sub: userUuid, email };
    return {
      accessToken: this.jwtService.sign(payload),
    };
  }

  /**
   * Retrieve the default USER role, creating it if it doesn't exist yet.
   * @returns The Role record for the default user role.
   */
  private async getOrCreateDefaultRole() {
    // Try to find existing non-deleted role
    let role = await this.prisma.role.findFirst({
      where: { name: DEFAULT_ROLE_NAME, deletedAt: null },
    });

    // Create the role if it's missing
    if (!role) {
      role = await this.prisma.role.create({
        data: { name: DEFAULT_ROLE_NAME, description: 'Default user role' },
      });
    }

    return role;
  }
}
