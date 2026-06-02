import { Component } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  loginForm: FormGroup;

  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {

    this.loginForm =
      this.fb.group({
        username: [
          '',
          Validators.required
        ],
        password: [
          '',
          Validators.required
        ]
      });
  }

  login(): void {

    if (
      this.authService.login(
        this.loginForm.value.username,
        this.loginForm.value.password
      )
    ) {

      this.router.navigate([
        '/dashboard'
      ]);

    } else {

      this.errorMessage =
        'Invalid Credentials';
    }
  }
}