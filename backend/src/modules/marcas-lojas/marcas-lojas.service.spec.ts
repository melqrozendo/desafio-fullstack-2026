import { Test, TestingModule } from '@nestjs/testing';
import { MarcasLojasService } from './marcas-lojas.service';

describe('MarcasLojasService', () => {
  let service: MarcasLojasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MarcasLojasService],
    }).compile();

    service = module.get<MarcasLojasService>(MarcasLojasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
