import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProdutosImgService } from './produtos-img.service';
import { CreateProdutosImgDto } from './dto/create-produtos-img.dto';

@Controller('produtos-img')
export class ProdutosImgController {
  constructor(private readonly produtosImgService: ProdutosImgService) {}

  @Post()
  create(@Body() createProdutosImgDto: CreateProdutosImgDto) {
    return this.produtosImgService.create(createProdutosImgDto);
  }

  @Get()
  findAll() {
    return this.produtosImgService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.produtosImgService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.produtosImgService.remove(id); 
  }
}
