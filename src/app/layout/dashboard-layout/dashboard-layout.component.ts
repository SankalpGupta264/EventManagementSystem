import { Component, OnInit } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { LayoutService } from '../../core/services/layout.service';

@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.scss']
})
export class DashboardLayoutComponent {

  @ViewChild('sidenav')
  sidenav!: MatSidenav;

  isMobile = false;

  constructor(
    private breakpointObserver: BreakpointObserver,
    private layoutService: LayoutService
  ) {

    this.breakpointObserver
      .observe('(max-width: 768px)')
      .subscribe(result => {

        this.isMobile = result.matches;

      });

    this.layoutService.toggleSidebar$
      .subscribe(() => {

        if (this.isMobile) {
          this.sidenav.toggle();
        }

      });
  }
}