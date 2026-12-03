import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { normalizeEmail } from '../utils/auth.utils';

export class LoginEmailDto {
  @ApiProperty({ example: 'accountant@example.com', format: 'email' })
  @Transform(normalizeEmail)
  @IsEmail({}, { message: 'Enter a valid email address' })
  @MaxLength(254)
  email: string;

  @ApiProperty({ example: 'a-strong-password' })
  @IsString()
  @MinLength(1, { message: 'Enter your password' })
  @MaxLength(128)
  password: string;
}
