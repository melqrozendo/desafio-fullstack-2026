import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Produto } from '../../models/produto.model';
import { ProdutoService } from '../../services/produto.service';
import { Marca } from '../../models/marca.model';
import { MarcaLoja } from '../../models/marca-loja.model';
import { MarcaService } from '../../services/marca.service';
import { LojaService } from '../../services/loja.service';
import { ImageUpload } from '../image-upload/image-upload';
import { NotificacaoService } from '../../services/notificacao.service';

@Component({
  selector: 'app-produto-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ImageUpload],
  templateUrl: './produto-form.html',
  styleUrl: './produto-form.scss',
})
export class ProdutoForm implements OnInit {
  // 1- Porta de Entrado de decisão de <Novo Cadastro> ou <Editar>
  @Input() produto: Produto | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<void>();

  private notificacaoService = inject(NotificacaoService);
  private prodService = inject(ProdutoService);
  private marcaService = inject(MarcaService);
  private lojaService = inject(LojaService);

  // Definindo objeto do forms que vem do Model
  public formProd: Produto = { 
    codigo: '', 
    marca: { codigo: '', nome: '' },
    loja: { codigo: '', nome: '' },
    modelo: '', 
    versao: '', 
    ano: '',
    quilometragem: 0,
    valor: 0,
    descricao: '',
    data_cadastro: '',
    data_update: '',
    imagens: []
  };

  // Dados para carregar select do forms
  public marcas: Marca[] = []; 
  public lojasFiltradas: MarcaLoja[] = [];

  // 2- Definindo a logica do selected (Marca e Loja)
  carregarProdutoParaEdicao(produto: Produto) {
    this.formProd = { ...produto };

    // Se o produto já tem uma marca, buscamos as lojas dela imediatamente
    if (this.formProd.marca && this.formProd.marca.codigo) {
      this.carregarLojas(this.formProd.marca.codigo);
    }
  }

  carregarLojas(marcaCodigo: string) {
    this.lojaService.getLojasPorMarca(marcaCodigo).subscribe(lojas => {
      this.lojasFiltradas = lojas;
    });
  }

  // Função para quando a Marca for selecionada
  onMarcaChange(marcaSelecionada: Marca): void {
    if(!marcaSelecionada || !marcaSelecionada.codigo) {
      this.lojasFiltradas = [];
      return;
    }

    this.carregarLojas(marcaSelecionada.codigo);
    this.formProd.loja = { codigo: '', nome: '' }; // resetando loja
  }

  public arquivosSelecionados: File[] = [];
  handleImages(files: File[]) {
    this.arquivosSelecionados = files;
  }
  
  // 3- Enquanto ocorrer Edit os dados são clonados (Shallow Copy)
  ngOnInit(): void {
    this.marcaService.getMarcas().subscribe(m => this.marcas = m);

    if (this.produto) {
      this.formProd = { ...this.produto };
      
      if (this.formProd.marca && this.formProd.marca.codigo) { // não resetar o campo lojas
        this.carregarLojas(this.formProd.marca.codigo);
      }
    }
  } 

  // Garantindo a selecao dos campos de Marcas e Lojas
  compareObjects(obj1: any, obj2: any): boolean {
    return obj1 && obj2 ? obj1.codigo === obj2.codigo : obj1 === obj2;
  }
  
  // 4- Método de Envio <PATCH> ou <POST>
  onSubmit(): void {
    console.log('Dados que serão enviados:', this.formProd);
    // Definindo FormData para Http
    const formData = new FormData();

    const { 
      codigo,
      marca,
      loja,
      valor,
      quilometragem,
      data_cadastro, 
      data_update,
      imagens,
      ...campos 
    } = this.formProd; 
    
    // Adicionamos as chaves de acordo com a Entity
    formData.append('fk_marca', marca.codigo);
    formData.append('fk_loja', loja.codigo);
    formData.append('valor', String(valor));
    formData.append('quilometragem', String(quilometragem));

    // Adicionamos o resto dos campos
    Object.keys(campos).forEach(key => {
      formData.append(key, (campos as any)[key]);
    });

    // Adicionamos as IMAGENS ao FormData
    this.arquivosSelecionados.forEach((file, index) => {
      formData.append('imagens', file, file.name);
    });

    // Enviando para o Service
    if (this.formProd.codigo) {
      this.prodService.update(codigo, formData).subscribe({
        next: () => {
          this.notificacaoService.show('Veículo atualizado com sucesso!'); // Notificação de Sucesso
          this.save.emit();
        },
        error: (err) => {
          this.notificacaoService.show('Erro ao atualizar veículo.', true); // Notificação de Erro
          console.error(err);
        }
      });
    } else {
      this.prodService.create(formData).subscribe({
        next: () => {
          this.notificacaoService.show('Veículo cadastrado com sucesso!'); // Notificação de Sucesso
          this.save.emit();
        },
        error: (err) => {
          this.notificacaoService.show('Erro ao cadastrar veículo.', true); // Notificação de Erro
          console.error(err);
        }
      });
    }
  }

  isConfirmDialogOpen = false;

  // 5- Método de Envio <DELETE>
  onDelete(): void {
    this.isConfirmDialogOpen = true;
  }

  confirmDelete(): void {
    if (this.formProd.codigo) {
      this.prodService.delete(this.formProd.codigo).subscribe({
        next: () => {
          this.isConfirmDialogOpen = false;
          this.notificacaoService.show('Veículo excluído com sucesso!'); // Notificação de Sucesso
          this.save.emit(); 
        },
        error: (err) => {
          this.notificacaoService.show('Erro ao excluir veículo.', true); // Notificação de Erro
          this.isConfirmDialogOpen = false;
          console.error(err);
        }
      });
    }
  }

  cancelDelete(): void {
    this.isConfirmDialogOpen = false;
  }

} 
