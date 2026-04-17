import { Module } from '@nestjs/common';
import { ProdutosImgService } from './produtos-img.service';
import { ProdutosImgController } from './produtos-img.controller';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  imports: [
    DatabaseModule
  ],
  controllers: [ProdutosImgController],
  providers: [ProdutosImgService],
})
export class ProdutosImgModule {} 
 