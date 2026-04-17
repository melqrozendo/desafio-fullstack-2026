import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { ProdutoList } from './components/produto-list/produto-list';

export const routes: Routes = [
    {
    path: '',
    component: Home,
    children: [
      { path: 'produtos', component: ProdutoList },
      { path: '', redirectTo: 'produtos', pathMatch: 'full' }
    ]
  }
];
