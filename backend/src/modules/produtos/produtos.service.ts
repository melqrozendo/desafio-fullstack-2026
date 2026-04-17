import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';
import { DataSource, Repository } from 'typeorm';
import { Produto } from './entities/produto.entity';
import { ProdutosImg } from '../produtos-img/entities/produtos-img.entity';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ProdutosService {
  // Configurando o repositório do db para a entity de Produtos
  private repository: Repository<Produto>
  private repoImgProduto: Repository<ProdutosImg>

  constructor(
    @Inject('DATA_SOURCE')
    private dataSource: DataSource,
  ) {
    this.repository = this.dataSource.getRepository(Produto);
    this.repoImgProduto = this.dataSource.getRepository(ProdutosImg);
  }

  // Regra de negocio para a ProdutosImg
  async create(dto: CreateProdutoDto, files: any[]) {
    // console.log('Dados do Produto:', dto);
    // console.log('Arquivos recebidos:', files);

    // 1- Salvar no repo de produtos
    const produto = this.repository.create({
      ...dto,
      marca: { codigo: dto.fk_marca } as any,
      loja: { codigo: dto.fk_loja } as any,
    });

    const novoProduto = await this.repository.save(produto);
    const idProduto = novoProduto.codigo;

    // 2- Definir caminho da pasta
    const uploadPath = path.join(process.cwd(), 'public', 'upload');

    // 3- Verifica se a pasta existe, se nao existe
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    // 4- Processa os arquivos de .png
    if (files && files.length > 0) {
      for (const file of files) {
        // Gera Hash único com UUID + extensão original
        const fileName = `${uuidv4()}${path.extname(file.originalname)}`;
        const filePath = path.join(uploadPath, fileName);

        // Salva o arquivo fisicamente
        fs.writeFileSync(filePath, file.buffer);

        // 5. Salva o PATH na tabela de imagens vinculado ao ID do produto
        await this.repoImgProduto.save({
          path: `/upload/${fileName}`,
          produto: { codigo: idProduto }
        });
      }
    }
    
    return novoProduto;
  }

  async findAll() {
    const registros = await this.repository.find({ relations: ['marca', 'loja', 'imagens'] });

    if (registros.length === 0) {
      throw new NotFoundException('Nenhum produto encontrado');
    }

    const baseUrl = 'http://localhost:3001/public';

    // console.log('=>', registros);

    const listaProdutos = registros.map(produto => ({
      ...produto,
      imagens: produto.imagens?.map(img => ({
      ...img,
        url: `${baseUrl}${img.path}`
      }))
    }));

    // console.log('=>', listaProdutos);

    return listaProdutos;
  }


  async update(codigo: string, dto: UpdateProdutoDto, files: any[]) {
    console.log('=>', codigo);
    console.log('Dados do Produto:', dto);
    console.log('Arquivos recebidos:', files);
    
    // 1- salvar atualização do produto
    const produto = await this.repository.findOneBy({ codigo });
    if(!produto) throw new NotFoundException('Produto não encontrado');
    this.repository.merge(produto, dto);
    if (dto.fk_marca) (produto.marca as any) = { codigo: dto.fk_marca };
    if (dto.fk_loja) (produto.loja as any) = { codigo: dto.fk_loja };

    // Contexto do Files: Salva novos registros
    if (files && files.length > 0) {
      // Contexto do Files: Deleta registros antigos
      const uploadPath = path.join(process.cwd(), 'public', 'upload');
  
      const imagensAntigas = await this.repoImgProduto.find({ 
        where: { 
          produto: { codigo: codigo }
        } 
      })
  
      for (const img of imagensAntigas) {
        // O path no banco é "/upload/nome.jpg", precisamos do caminho absoluto no disco
        const arquivoNoDisco = path.join(process.cwd(), 'public', img.path);
        
        // Deleta o arquivo físico se ele existir
        if (fs.existsSync(arquivoNoDisco)) {
          fs.unlinkSync(arquivoNoDisco);
        }
      }
  
      await this.repoImgProduto.delete({ 
        produto: { codigo: codigo }
      } as any);
      
      // Garante que a pasta existe para os novos arquivos
      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }

      for (const file of files) {
        const fileName = `${uuidv4()}${path.extname(file.originalname)}`;
        const filePath = path.join(uploadPath, fileName);

        // Salva o novo arquivo físico
        fs.writeFileSync(filePath, file.buffer);

        // Salva o novo registro no banco
        await this.repoImgProduto.save({
          path: `/upload/${fileName}`,
          produto: { codigo: codigo }
        });
      }
    };

    const updateProduto =  await this.repository.save(produto);

    return updateProduto;
  }

  async remove(codigo: string) {
    const produto = await this.repository.findOneBy({ codigo });
    if(!produto) return null;

    const imagens = await this.repoImgProduto.find({
      where: { produto: { codigo: codigo } } as any
    });

    for (const img of imagens) {
      const arquivoNoDisco = path.join(process.cwd(), 'public', img.path);
      if (fs.existsSync(arquivoNoDisco)) {
        fs.unlinkSync(arquivoNoDisco);
      }
    }

    await this.repoImgProduto.delete({ 
      produto: { codigo: codigo } 
    } as any);

    return this.repository.remove(produto);
  }
}
