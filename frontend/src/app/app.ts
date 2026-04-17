import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Notificacao } from './components/notificacao/notificacao';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Notificacao],
  styleUrl: './app.scss',
  template: `
    <router-outlet></router-outlet>
    <app-notificacao></app-notificacao>
  `
})
export class App {
  protected readonly title = signal('frontend'); 
} 
