import { PartialType } from '@nestjs/mapped-types';
import { CreateMarcasLojaDto } from './create-marcas-loja.dto';

export class UpdateMarcasLojaDto extends PartialType(CreateMarcasLojaDto) {}
