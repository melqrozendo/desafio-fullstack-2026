import { Module } from '@nestjs/common';
import { MarcasLojasService } from './marcas-lojas.service';
import { MarcasLojasController } from './marcas-lojas.controller';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  imports: [
    DatabaseModule
  ],
  controllers: [MarcasLojasController],
  providers: [MarcasLojasService],
})
export class MarcasLojasModule {}
