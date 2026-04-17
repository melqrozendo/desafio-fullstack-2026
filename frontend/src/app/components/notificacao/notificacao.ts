import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NotificacaoService } from '../../services/notificacao.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCheckCircle, faExclamationCircle, faXmark } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-notificacao',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './notificacao.html',
  styleUrl: './notificacao.scss',
})
export class Notificacao {

  // Atribuindo o service de notificação ao componente
  public ns = inject(NotificacaoService);

  // nomeado icon
  iconSuccess = faCheckCircle;
  iconError = faExclamationCircle;
  iconClose = faXmark;
}
