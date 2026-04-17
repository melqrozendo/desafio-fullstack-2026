import { Test, TestingModule } from '@nestjs/testing';
import { ProdutosImgController } from './produtos-img.controller';
import { ProdutosImgService } from './produtos-img.service';

describe('ProdutosImgController', () => {
  let controller: ProdutosImgController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProdutosImgController],
      providers: [ProdutosImgService],
    }).compile();

    controller = module.get<ProdutosImgController>(ProdutosImgController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
