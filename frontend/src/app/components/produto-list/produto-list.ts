import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Produto } from '../../models/produto.model';
import { ProdutoService } from '../../services/produto.service';
import { ProdutoForm } from '../produto-form/produto-form';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faGear, faMapMarkerAlt, faPlus, faShoppingCart } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-produto-list',
  standalone: true,
  imports: [CommonModule, ProdutoForm, FontAwesomeModule],
  templateUrl: './produto-list.html',
  styleUrl: './produto-list.scss',
})
export class ProdutoList implements OnInit { 
  // nomeando icon
  iconPlus = faPlus;
  iconSettings = faGear;
  iconCart = faShoppingCart;
  iconLocation = faMapMarkerAlt;

  // 1- Inicializa como um signal (Estado inicial do html)
  public produtos = signal<Produto[]>([]); 
  public isModalOpen = signal(false);
  public selectedProduto = signal<Produto | null>(null);

  // 2- Buscar a ferramente dentro do service para usar (listar dados)
  private prodService = inject(ProdutoService); 

  // 3- Ativa o carregamento de dados
  ngOnInit(): void {
    this.loadProdutos(); 
  }

  // 4- Aguarda a resposta do backend pelo .subscribe e o .set carrega o signal
  loadProdutos(): void {
    this.prodService.getProdutos().subscribe(data => this.produtos.set(data));
  }

  // 5-chamando a funcao de openModal da produto-form
  openModal(prod: Produto | null = null): void {
    this.selectedProduto.set(prod);
    this.isModalOpen.set(true);
  }

  // 6-chamando a funcao de closeModal da produto-form
  closeModal(): void {
    this.isModalOpen.set(false);
    this.selectedProduto.set(null);
  }

  // 7-chamando a funcao de salvar produto
  handleSave(): void {
    this.closeModal();
    this.loadProdutos(); // Regarrega a lista após salvar/editar
  }
} 
