import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtGuard } from '@/shared/guards/jwt.guard';
import { CurrentUser } from '@/shared/decorators/current-user.decorator';
import type { AuthenticatedUser } from '@/shared/interfaces/authenticated-user.interface';
import { EmailAuthService } from '../services/email.service';
import { SessionService } from '../services/session.service';
import {
  MessageResponse,
  PublicUserEntity,
} from '../entities/auth-response.entity';

@ApiTags('Authentication')
@ApiBearerAuth()
@Controller('auth')
@UseGuards(JwtGuard)
export class SessionController {
  constructor(
    private readonly authService: EmailAuthService,
    private readonly sessions: SessionService,
  ) {}

  @Get('me')
  @ApiOperation({ summary: 'Current user' })
  @ApiResponse({ status: 200, type: PublicUserEntity })
  me(@CurrentUser('id') userId: string) {
    return this.authService.me(userId);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sign out (revokes the current session)' })
  @ApiResponse({ status: 200, type: MessageResponse })
  async logout(@CurrentUser() user: AuthenticatedUser) {
    await this.sessions.revoke(user.session_id, user.id);
    return { message: 'Signed out' };
  }
}
