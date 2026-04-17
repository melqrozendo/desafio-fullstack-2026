import { Test, TestingModule } from '@nestjs/testing';
import { MarcasLojasController } from './marcas-lojas.controller';
import { MarcasLojasService } from './marcas-lojas.service';

describe('MarcasLojasController', () => {
  let controller: MarcasLojasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MarcasLojasController],
      providers: [MarcasLojasService],
    }).compile();

    controller = module.get<MarcasLojasController>(MarcasLojasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
