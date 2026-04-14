import { IsNumber, Max, Min } from 'class-validator';

export class SetRatingDto {
  @IsNumber()
  @Min(1)
  @Max(10)
  ertekeles: number;
}
