import { Inject, Injectable } from '@nestjs/common';
import { CreateLojaDto } from './dto/create-loja.dto';
import { UpdateLojaDto } from './dto/update-loja.dto';
import { DataSource, Repository } from 'typeorm';
import { Loja } from './entities/loja.entity';

@Injectable()
export class LojasService {
  // Configurando o repositório do db para a entity de Lojas
  private repository: Repository<Loja>

  constructor(
    @Inject('DATA_SOURCE')
    private dataSource: DataSource,
  ) {
    this.repository = this.dataSource.getRepository(Loja);
  }

  // Regra de negocio para a Lojas
  create(dto: CreateLojaDto) {
    const loja = this.repository.create(dto);
    return this.repository.save(loja);
  }

  findAll() {
    return this.repository.find();
  }

  findOne(codigo: string) {
    return this.repository.findOneBy({ codigo })
  }

  async update(codigo: string, dto: UpdateLojaDto) {
    const loja = await this.repository.findOneBy({ codigo })
    if(!loja) return null;
    this.repository.merge(loja, dto);
    return this.repository.save(loja);
  }

  async remove(codigo: string) {
    const loja = await this.repository.findOneBy({ codigo })
    if(!loja) return null;
    return this.repository.remove(loja);
  }
}
