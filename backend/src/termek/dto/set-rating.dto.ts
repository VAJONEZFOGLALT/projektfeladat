import { IsNumber, Max, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SetRatingDto {
  @ApiProperty({ example: 7.8, minimum: 1, maximum: 10 })
  @IsNumber()
  @Min(1)
  @Max(10)
  ertekeles: number;
}
