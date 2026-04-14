import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { TermekService } from './termek.service';
import { CreateTermekDto } from './dto/create-termek.dto';
import { UpdateTermekDto } from './dto/update-termek.dto';
import { SetColorDto } from './dto/set-color.dto';
import { SetRatingDto } from './dto/set-rating.dto';

@Controller('termek')
export class TermekController {
  constructor(private readonly termekService: TermekService) {}

  @Post()
  create(@Body() createTermekDto: CreateTermekDto) {
    return this.termekService.create(createTermekDto);
  }

  @Get()
  findAll() {
    return this.termekService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.termekService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTermekDto: UpdateTermekDto,
  ) {
    return this.termekService.update(id, updateTermekDto);
  }

  @Patch(':id/stock/increase')
  increaseStock(@Param('id', ParseIntPipe) id: number) {
    return this.termekService.increaseStock(id);
  }

  @Patch(':id/stock/decrease')
  decreaseStock(@Param('id', ParseIntPipe) id: number) {
    return this.termekService.decreaseStock(id);
  }

  @Patch(':id/publish')
  publish(@Param('id', ParseIntPipe) id: number) {
    return this.termekService.publish(id);
  }

  @Patch(':id/unpublish')
  unpublish(@Param('id', ParseIntPipe) id: number) {
    return this.termekService.unpublish(id);
  }

  @Patch(':id/color')
  setColor(
    @Param('id', ParseIntPipe) id: number,
    @Body() setColorDto: SetColorDto,
  ) {
    return this.termekService.setColor(id, setColorDto.szin);
  }

  @Patch(':id/rating')
  setRating(
    @Param('id', ParseIntPipe) id: number,
    @Body() setRatingDto: SetRatingDto,
  ) {
    return this.termekService.setRating(id, setRatingDto.ertekeles);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.termekService.remove(id);
  }
}
