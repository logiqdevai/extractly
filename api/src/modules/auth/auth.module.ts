import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { PrismaModule } from '@/core/databases/prisma/prisma.module';
import { CreateJwtServiceModule } from '@/shared/utils/jwt/jwt.module';
import { ResendModule } from '@/integrations/notifications/resend/resend.module';
import { EmailAuthController } from './controllers/email.controller';
import { PasswordController } from './controllers/password.controller';
import { SessionController } from './controllers/session.controller';
import { EmailAuthService } from './services/email.service';
import { PasswordService } from './services/password.service';
import { SessionService } from './services/session.service';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [PrismaModule, PassportModule, CreateJwtServiceModule, ResendModule],
  providers: [EmailAuthService, PasswordService, SessionService, JwtStrategy],
  controllers: [EmailAuthController, SessionController, PasswordController],
  exports: [SessionService],
})
export class AuthModule {}
