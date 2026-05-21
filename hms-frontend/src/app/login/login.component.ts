import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMsg = '';
  loading = false;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      userId: ['', [Validators.required, Validators.minLength(8), Validators.pattern('^[a-zA-Z0-9]+$')]],
      password: ['', [Validators.required, Validators.minLength(10),
        Validators.pattern('^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+=\\-{}\\[\\]|:;"\'<>,.?/`~]).{10,}$')]]
    });

    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/patients']);
    }
  }

  get userId() { return this.loginForm.get('userId')!; }
  get password() { return this.loginForm.get('password')!; }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.errorMsg = '';
    const { userId, password } = this.loginForm.value;
    this.authService.login(userId, password).subscribe({
      next: (res) => {
        this.authService.setLoggedIn(userId);
        this.router.navigate(['/patients']);
      },
      error: (err) => {
        this.errorMsg = err.error?.message || 'Login failed. Please try again.';
        this.loading = false;
      }
    });
  }
}
