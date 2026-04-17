import { Test, TestingModule } from '@nestjs/testing';
import { ProdutosImgService } from './produtos-img.service';

describe('ProdutosImgService', () => {
  let service: ProdutosImgService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProdutosImgService],
    }).compile();

    service = module.get<ProdutosImgService>(ProdutosImgService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
