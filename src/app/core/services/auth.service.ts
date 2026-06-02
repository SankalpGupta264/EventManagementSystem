import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private router: Router
  ) {}

  login(
    username: string,
    password: string
    ): boolean {

    if (
        username === 'admin' &&
        password === 'admin123'
    ) {

        localStorage.setItem(
        'isLoggedIn',
        'true'
        );

        localStorage.setItem(
        'role',
        'admin'
        );

        return true;
    }

    if (
        username === 'manager' &&
        password === 'manager123'
    ) {

        localStorage.setItem(
        'isLoggedIn',
        'true'
        );

        localStorage.setItem(
        'role',
        'manager'
        );

        return true;
    }

    return false;
    }

  logout(): void {

    localStorage.clear();

    this.router.navigate([
      '/login'
    ]);
  }

  isAuthenticated(): boolean {

    return (
      localStorage.getItem(
        'isLoggedIn'
      ) === 'true'
    );
  }

  getRole(): string {

    return (
      localStorage.getItem('role') ||
      ''
    );
  }
}