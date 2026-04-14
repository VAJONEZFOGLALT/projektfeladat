import { ApiProperty } from '@nestjs/swagger';

export class Termek {
	@ApiProperty({ example: 1 })
	id: number;

	@ApiProperty({ example: 'Wireless eger' })
	nev: string;

	@ApiProperty({ example: 12999.99 })
	ar: number;

	@ApiProperty({ example: 25 })
	raktariDarabszam: number;

	@ApiProperty({ example: 'fekete' })
	szin: string;

	@ApiProperty({ example: 8.7, minimum: 1, maximum: 10 })
	ertekeles: number;

	@ApiProperty({ example: 2025 })
	kiadasEve: number;

	@ApiProperty({ example: true })
	publikalt: boolean;
}
