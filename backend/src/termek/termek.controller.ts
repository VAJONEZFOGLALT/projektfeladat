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
import {
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { Termek } from './entities/termek.entity';

@ApiTags('termek')
@Controller('termek')
export class TermekController {
  constructor(private readonly termekService: TermekService) {}

  @Post()
  @ApiOperation({ summary: 'Uj termek letrehozasa' })
  @ApiOkResponse({ type: Termek })
  create(@Body() createTermekDto: CreateTermekDto) {
    return this.termekService.create(createTermekDto);
  }

  @Get()
  @ApiOperation({ summary: 'Az osszes termek listazasa' })
  @ApiOkResponse({ type: Termek, isArray: true })
  findAll() {
    return this.termekService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Termek lekerese azonosito alapjan' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ type: Termek })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.termekService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Termek adatainak modositasa' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ type: Termek })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTermekDto: UpdateTermekDto,
  ) {
    return this.termekService.update(id, updateTermekDto);
  }

  @Patch(':id/stock/increase')
  @ApiOperation({ summary: 'Raktarkeszlet novelese 1-gyel' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ type: Termek })
  increaseStock(@Param('id', ParseIntPipe) id: number) {
    return this.termekService.increaseStock(id);
  }

  @Patch(':id/stock/decrease')
  @ApiOperation({ summary: 'Raktarkeszlet csokkentese 1-gyel' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ type: Termek })
  decreaseStock(@Param('id', ParseIntPipe) id: number) {
    return this.termekService.decreaseStock(id);
  }

  @Patch(':id/publish')
  @ApiOperation({ summary: 'Termek publikalt allapotba allitasa' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ type: Termek })
  publish(@Param('id', ParseIntPipe) id: number) {
    return this.termekService.publish(id);
  }

  @Patch(':id/unpublish')
  @ApiOperation({ summary: 'Termek publikaciojanak visszavonasa' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ type: Termek })
  unpublish(@Param('id', ParseIntPipe) id: number) {
    return this.termekService.unpublish(id);
  }

  @Patch(':id/color')
  @ApiOperation({ summary: 'Termek szinenek modositasa' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiBody({ type: SetColorDto })
  @ApiOkResponse({ type: Termek })
  setColor(
    @Param('id', ParseIntPipe) id: number,
    @Body() setColorDto: SetColorDto,
  ) {
    return this.termekService.setColor(id, setColorDto.szin);
  }

  @Patch(':id/rating')
  @ApiOperation({ summary: 'Termek ertekelesenek modositasa' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiBody({ type: SetRatingDto })
  @ApiOkResponse({ type: Termek })
  setRating(
    @Param('id', ParseIntPipe) id: number,
    @Body() setRatingDto: SetRatingDto,
  ) {
    return this.termekService.setRating(id, setRatingDto.ertekeles);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Termek torlese' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ type: Termek })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.termekService.remove(id);
  }
}
