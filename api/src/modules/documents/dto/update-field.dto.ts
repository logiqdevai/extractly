import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateFieldDto {
  @ApiProperty({
    nullable: true,
    example: '24.00',
    description: 'New value; empty or null clears it',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  value: string | null;
}
