import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateTermekDto {
  @IsString()
  nev: string;

  @IsNumber()
  @Min(0)
  ar: number;

  @IsInt()
  @Min(0)
  raktariDarabszam: number;

  @IsString()
  szin: string;

  @IsNumber()
  @Min(0)
  @Max(10)
  ertekeles: number;

  @IsInt()
  kiadasEve: number;

  @IsBoolean()
  publikalt: boolean;
}
