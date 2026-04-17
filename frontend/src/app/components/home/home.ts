import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHome, faGear, faRightFromBracket, faUser } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, FontAwesomeModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  isCollapsed: boolean = true; // define se o aside começa aberto ou fechado

  // nomeando icon
  iconHome = faHome;
  iconSettings = faGear;
  iconExit = faRightFromBracket;
  iconUser = faUser;
  
  constructor() {}

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
  }
}
