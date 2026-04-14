import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTermekDto {
  @ApiProperty({ example: 'Mechanical keyboard' })
  @IsString()
  nev: string;

  @ApiProperty({ example: 35999.99, minimum: 0 })
  @IsNumber()
  @Min(0)
  ar: number;

  @ApiProperty({ example: 12, minimum: 0 })
  @IsInt()
  @Min(0)
  raktariDarabszam: number;

  @ApiProperty({ example: 'szurke' })
  @IsString()
  szin: string;

  @ApiProperty({ example: 9.5, minimum: 0, maximum: 10 })
  @IsNumber()
  @Min(0)
  @Max(10)
  ertekeles: number;

  @ApiProperty({ example: 2024 })
  @IsInt()
  kiadasEve: number;

  @ApiProperty({ example: false })
  @IsBoolean()
  publikalt: boolean;
}
