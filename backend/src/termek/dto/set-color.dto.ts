import { IsString } from 'class-validator';

export class SetColorDto {
  @IsString()
  szin: string;
}
