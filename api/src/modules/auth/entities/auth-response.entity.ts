import { ApiProperty } from '@nestjs/swagger';

export class PublicUserEntity {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  id: string;

  @ApiProperty({ example: 'accountant@example.com' })
  email: string;

  @ApiProperty({ example: 'USER' })
  role: string;

  @ApiProperty()
  created_at: Date;
}

export class AuthResponse {
  @ApiProperty({ description: 'JWT access token (Bearer)' })
  access_token: string;

  @ApiProperty({ description: 'Token expiry as a Unix timestamp (seconds)' })
  expires_in: number;

  @ApiProperty({ type: PublicUserEntity })
  user: PublicUserEntity;
}

export class MessageResponse {
  @ApiProperty()
  message: string;
}
