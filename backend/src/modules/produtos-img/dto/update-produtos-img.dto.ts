import { PartialType } from '@nestjs/mapped-types';
import { CreateProdutosImgDto } from './create-produtos-img.dto';

export class UpdateProdutosImgDto extends PartialType(CreateProdutosImgDto) {}
