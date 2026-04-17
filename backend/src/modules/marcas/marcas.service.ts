import { Inject, Injectable } from '@nestjs/common';
import { CreateMarcaDto } from './dto/create-marca.dto';
import { UpdateMarcaDto } from './dto/update-marca.dto';
import { DataSource, Repository } from 'typeorm';
import { Marca } from './entities/marca.entity';

@Injectable()
export class MarcasService {
  // Configurando o repositório do db para a entity de Marcas
  private repository: Repository<Marca>

  constructor(
    @Inject('DATA_SOURCE')
    private dataSource: DataSource,
  ) {
    this.repository = this.dataSource.getRepository(Marca);
  }

  // Regra de negocio para a Marcas
  create(dto: CreateMarcaDto) {
    const marca = this.repository.create(dto);
    return this.repository.save(marca);
  }

  findAll() {
    return this.repository.find();
  }

  findOne(codigo: string) {
    return this.repository.findOneBy({ codigo })
  }

  async update(codigo: string, dto: UpdateMarcaDto) {
    const marca = await this.repository.findOneBy({ codigo });
    if(!marca) return null;
    this.repository.merge(marca, dto);
    return this.repository.save(marca);
  }

  async remove(codigo: string) {
    const marca = await this.repository.findOneBy({ codigo });
    if(!marca) return null;
    return this.repository.remove(marca);
  }
} 
