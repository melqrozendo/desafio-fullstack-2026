import { Test, TestingModule } from '@nestjs/testing';
import { ProdutosController } from './produtos.controller';
import { ProdutosService } from './produtos.service';
import { mockVeiculos } from './veiculo.mock';

describe('ProdutosController', () => {
  let controller: ProdutosController;

  const mockProdutosService = {
    findAll: jest.fn().mockResolvedValue(mockVeiculos)
  }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProdutosController],
      providers: [{
        provide: ProdutosService, 
        useValue: mockProdutosService
      }],
    }).compile();

    controller = module.get<ProdutosController>(ProdutosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('Deve retornar a lista de veículos com sucesso', async () => {
    const resultado = await controller.findAll();
    
    // Verifica se o primeiro item é o Corolla
    expect(resultado[0].modelo).toEqual('Corolla');
    
    // Verifica se o valor do HB20 está correto
    expect(resultado[1].valor).toBe(105900.00);
    
    // Verifica se a lista contém a quantidade certa de itens mockados
    expect(resultado.length).toBe(mockVeiculos.length);
  });
});
