import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { LayoutService } from '../../core/services/layout.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {

  constructor(
    public authService: AuthService,
    private layoutService: LayoutService
  ) {}

  logout(): void {
    this.authService.logout();
  }

  toggleSidebar(): void {
    this.layoutService.toggleSidebar();
  }
}
