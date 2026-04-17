import { Inject, Injectable } from '@nestjs/common';
import { CreateProdutosImgDto } from './dto/create-produtos-img.dto';
import { DataSource, Repository } from 'typeorm';
import { ProdutosImg } from './entities/produtos-img.entity'; 

@Injectable()
export class ProdutosImgService {
  // Configurando o repositório do db para a entity de ProdutosImg
  private repository: Repository<ProdutosImg>

  constructor(
    @Inject('DATA_SOURCE')
    private dataSource: DataSource,
  ) {
    this.repository = this.dataSource.getRepository(ProdutosImg);
  }

  // Regra de negocio para a ProdutosImg
  create(dto: CreateProdutosImgDto) {
    const produtoImg = this.repository.create({
      path: dto.path,
      produto: { codigo: dto.fk_produto } as any
    });
    return this.repository.save(produtoImg);
  }

  findAll() {
    return this.repository.find({ relations: ['produto'] });
  }

  findOne(codigo: string) {
    return this.repository.findOne({ 
      where: { codigo } as any, 
      relations: ['produto'] 
    });
  }

  async remove(codigo: string) {
    const produtoImg = await this.repository.findOneBy({ codigo })
    if(!produtoImg) return null;
    return this.repository.remove(produtoImg);
  }
}
