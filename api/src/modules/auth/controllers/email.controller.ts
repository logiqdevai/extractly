import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  RateLimit,
  RateLimitGroups,
} from '@/shared/throttling/rate-limit.decorator';
import { EmailAuthService } from '../services/email.service';
import { RegisterEmailDto } from '../dto/register-email.dto';
import { LoginEmailDto } from '../dto/login-email.dto';
import { AuthResponse } from '../entities/auth-response.entity';

@ApiTags('Authentication')
@Controller('auth/email')
@RateLimit(RateLimitGroups.AUTH)
export class EmailAuthController {
  constructor(private readonly authService: EmailAuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register with email and password' })
  @ApiResponse({ status: 201, type: AuthResponse })
  @ApiResponse({ status: 409, description: 'Email already registered' })
  register(@Body() dto: RegisterEmailDto) {
    return this.authService.registerWithEmail(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sign in with email and password' })
  @ApiResponse({ status: 200, type: AuthResponse })
  @ApiResponse({ status: 401, description: 'Incorrect email or password' })
  login(@Body() dto: LoginEmailDto) {
    return this.authService.loginWithEmail(dto);
  }
}
