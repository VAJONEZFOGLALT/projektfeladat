import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SetColorDto {
  @ApiProperty({ example: 'kek' })
  @IsString()
  szin: string;
}
