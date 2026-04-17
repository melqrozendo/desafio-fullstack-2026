import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateMarcasLojaDto } from './dto/create-marcas-loja.dto';
import { DataSource, Repository } from 'typeorm';
import { MarcasLoja } from './entities/marcas-loja.entity';

@Injectable()
export class MarcasLojasService {
  // Configurando o repositório do db para a entity de MarcasLoja
  private repository: Repository<MarcasLoja>

  constructor(
    @Inject('DATA_SOURCE')
    private dataSource: DataSource,
  ) {
    this.repository = this.dataSource.getRepository(MarcasLoja);
  }

  // Regra de negocio para a MarcasLoja
  async create(dto: CreateMarcasLojaDto) {
    const marcaLoja = this.repository.create({
      marca: { codigo: dto.fk_marca }, 
      loja: { codigo: dto.fk_loja },
    });
    return this.repository.save(marcaLoja);
  } 

  async findAll() {
    return this.repository.find({ relations: ['marca', 'loja'] });
  }

  async findAllByMarca(marcaId: string) {
    const registro = await this.repository.find({
      where: { marca: { codigo: marcaId }},
      relations: ['marca', 'loja']
    });

    if (!registro) throw new NotFoundException('Vínculo não encontrado');
    return registro;
  }

  async remove(codigo: string) {
    const marcaLoja = await this.repository.findOneBy({ codigo })
    if(!marcaLoja) return null;
    return this.repository.remove(marcaLoja);
  }
}
