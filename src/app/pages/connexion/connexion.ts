import {Component} from '@angular/core';
import {FormBuilder, FormGroup, Validators, ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {AuthService, ConnexionData} from '../../services/auth-services/auth-services';

@Component({
  selector: 'app-connexion',
  imports: [CommonModule, ReactiveFormsModule,],
  templateUrl: './connexion.html',
  styleUrl: './connexion.scss'
})
export class Connexion {
  loginForm: FormGroup;
  apiMessage: string = '';

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value as ConnexionData).subscribe({
        next: (response) => {
          this.apiMessage = response?.message || 'Connexion réussie !';
        },
        error: (error) => {
          this.apiMessage = error?.error?.message || 'Erreur de connexion';
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
