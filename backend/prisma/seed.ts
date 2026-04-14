import dotenv from 'dotenv';
import path from 'node:path';
import { PrismaClient } from '../generated/prisma/client';

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const prisma = new PrismaClient();

const termekek = [
	{
		nev: 'Vezetek nelkuli fejhallgato',
		ar: 29990,
		raktariDarabszam: 18,
		szin: 'fekete',
		ertekeles: 8,
		kiadasEve: 2024,
		publikalt: true,
	},
	{
		nev: 'USB-C kabel 1m',
		ar: 3490,
		raktariDarabszam: 120,
		szin: 'feher',
		ertekeles: 7,
		kiadasEve: 2023,
		publikalt: true,
	},
	{
		nev: 'Mechanikus billentyuzet',
		ar: 24990,
		raktariDarabszam: 25,
		szin: 'kek',
		ertekeles: 9,
		kiadasEve: 2025,
		publikalt: true,
	},
	{
		nev: 'Bluetooth hangszoro',
		ar: 18990,
		raktariDarabszam: 31,
		szin: 'piros',
		ertekeles: 6,
		kiadasEve: 2022,
		publikalt: false,
	},
	{
		nev: 'Asztali lampa LED',
		ar: 9990,
		raktariDarabszam: 44,
		szin: 'sarga',
		ertekeles: 0,
		kiadasEve: 2026,
		publikalt: false,
	},
	{
		nev: 'Hordozhato SSD 1TB',
		ar: 42990,
		raktariDarabszam: 12,
		szin: 'szurke',
		ertekeles: 10,
		kiadasEve: 2024,
		publikalt: true,
	},
	{
		nev: 'Ergonomikus egerpad',
		ar: 5990,
		raktariDarabszam: 67,
		szin: 'zold',
		ertekeles: 5,
		kiadasEve: 2023,
		publikalt: true,
	},
	{
		nev: 'Webkamera Full HD',
		ar: 15990,
		raktariDarabszam: 20,
		szin: 'fekete',
		ertekeles: 8,
		kiadasEve: 2025,
		publikalt: true,
	},
];

async function main() {
	console.log('Starting seed...');

	await prisma.termek.deleteMany();
	console.log('Old Termek records cleared.');

	await prisma.termek.createMany({
		data: termekek,
	});

	const count = await prisma.termek.count();
	console.log(`Seed completed. ${count} termek feltoltve.`);
}

main()
	.catch((error) => {
		console.error('Seed failed:', error);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
