import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFiles } from '@nestjs/common';
import { ProdutosService } from './produtos.service';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import 'multer';

@Controller('produtos')
export class ProdutosController {
  constructor(private readonly produtosService: ProdutosService) {}

  // Recebe o pacote do Frontend e entrega para o service (Regra de Negocio)
  @Post()
  @UseInterceptors(FilesInterceptor('imagens', 3))
  async create(
    @Body() createProdutoDto: CreateProdutoDto,
    @UploadedFiles() files: any[]
  ) {
    return this.produtosService.create(createProdutoDto, files);
  }

  @Get()
  findAll() {
    return this.produtosService.findAll();
  }

  @Patch(':id')
  @UseInterceptors(FilesInterceptor('imagens', 3))
  async update(
    @Param('id') id: string, 
    @Body() updateProdutoDto: UpdateProdutoDto,
    @UploadedFiles() files: any[]
  ) {
    return this.produtosService.update(id, updateProdutoDto, files);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.produtosService.remove(id); 
  }
}
