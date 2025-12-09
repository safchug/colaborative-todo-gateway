import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(private jwtService: JwtService, private configService: ConfigService) {}

  /**
   * Register a new user
   * In production, this would call the Auth microservice
   */
  async register(registerDto: RegisterDto) {
    try {
      // TODO: Forward to Auth microservice
      const authServiceUrl = this.configService.get<string>('AUTH_SERVICE_URL');
      this.logger.log(`Forwarding registration to ${authServiceUrl}`);

      // Placeholder response
      return {
        message: 'User registered successfully',
        user: {
          id: 'user-' + Date.now(),
          email: registerDto.email,
          name: registerDto.name,
        },
      };
    } catch (error) {
      this.logger.error('Registration error:', error);
      throw error;
    }
  }

  /**
   * Login user and return JWT token
   * In production, this would validate credentials with Auth microservice
   */
  async login(loginDto: LoginDto) {
    try {
      // TODO: Validate credentials with Auth microservice
      const authServiceUrl = this.configService.get<string>('AUTH_SERVICE_URL');
      this.logger.log(`Forwarding login to ${authServiceUrl}`);

      // Placeholder user
      const user = {
        id: 'user-123',
        email: loginDto.email,
        name: 'Test User',
      };

      const payload = {
        sub: user.id,
        email: user.email,
        name: user.name,
      };

      const accessToken = await this.jwtService.signAsync(payload);
      const refreshToken = await this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        expiresIn: this.configService.get('JWT_REFRESH_EXPIRATION', '7d') as any,
      });

      return {
        accessToken,
        refreshToken,
        user,
      };
    } catch (error) {
      this.logger.error('Login error:', error);
      throw new UnauthorizedException('Invalid credentials');
    }
  }

  /**
   * Refresh access token using refresh token
   */
  async refreshToken(refreshToken: string) {
    try {
      const payload = await this.jwtService.verifyAsync(refreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      });

      const newPayload = {
        sub: payload.sub,
        email: payload.email,
        name: payload.name,
      };

      const accessToken = await this.jwtService.signAsync(newPayload);

      return {
        accessToken,
      };
    } catch (error) {
      this.logger.error('Token refresh error:', error);
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  /**
   * Validate user session
   */
  async validateUser(userId: string) {
    // TODO: Call Auth microservice to validate user
    return {
      id: userId,
      email: 'user@example.com',
      name: 'Test User',
    };
  }
}
