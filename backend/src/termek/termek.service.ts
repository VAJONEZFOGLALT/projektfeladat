import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTermekDto } from './dto/create-termek.dto';
import { UpdateTermekDto } from './dto/update-termek.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class TermekService {
  constructor(private readonly prisma: PrismaService) {}

  create(createTermekDto: CreateTermekDto) {
    return this.prisma.termek.create({
      data: createTermekDto,
    });
  }

  findAll() {
    return this.prisma.termek.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const termek = await this.prisma.termek.findUnique({
      where: { id },
    });

    if (!termek) {
      throw new NotFoundException(`A(z) ${id} azonositoju termek nem talalhato.`);
    }

    return termek;
  }

  async update(id: number, updateTermekDto: UpdateTermekDto) {
    await this.findOne(id);

    return this.prisma.termek.update({
      where: { id },
      data: updateTermekDto,
    });
  }

  async increaseStock(id: number) {
    await this.findOne(id);

    return this.prisma.termek.update({
      where: { id },
      data: {
        raktariDarabszam: {
          increment: 1,
        },
      },
    });
  }

  async decreaseStock(id: number) {
    const termek = await this.findOne(id);

    if (termek.raktariDarabszam <= 0) {
      throw new BadRequestException('A raktari darabszam nem lehet 0 alatt.');
    }

    return this.prisma.termek.update({
      where: { id },
      data: {
        raktariDarabszam: {
          decrement: 1,
        },
      },
    });
  }

  async publish(id: number) {
    await this.findOne(id);

    return this.prisma.termek.update({
      where: { id },
      data: {
        publikalt: true,
      },
    });
  }

  async unpublish(id: number) {
    await this.findOne(id);

    return this.prisma.termek.update({
      where: { id },
      data: {
        publikalt: false,
      },
    });
  }

  async setColor(id: number, szin: string) {
    await this.findOne(id);

    return this.prisma.termek.update({
      where: { id },
      data: {
        szin,
      },
    });
  }

  async setRating(id: number, ertekeles: number) {
    await this.findOne(id);

    return this.prisma.termek.update({
      where: { id },
      data: {
        ertekeles,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.termek.delete({
      where: { id },
    });
  }
}
