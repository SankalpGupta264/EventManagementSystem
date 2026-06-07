import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {

  toggleSidebar$ = new Subject<void>();

  toggleSidebar(): void {
    this.toggleSidebar$.next();
  }
}