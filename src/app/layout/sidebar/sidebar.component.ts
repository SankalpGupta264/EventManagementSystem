import { Component } from '@angular/core';

import { AuthService } from '../../core/services/auth.service';
import { SIDEBAR_MENU } from '../../shared/constants/sidebar-menu';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {

  menuItems: any[] = [];

  constructor(
    private authService: AuthService
  ) {

    const role =
      this.authService.getRole();

    this.menuItems =
      SIDEBAR_MENU[
        role as keyof typeof SIDEBAR_MENU
      ] || [];
  }
}