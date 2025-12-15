import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthService} from '../../services/auth-services/auth-services';

@Component({
  selector: 'app-mot-de-passe',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './mot-de-passe.html',
  styleUrl: './mot-de-passe.scss'
})
export class MotDePasse {
  resetForm: FormGroup;
  apiMessage: string = '';
  newPassword: string = '';

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.resetForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit() {
    if (this.resetForm.valid) {
      this.authService.resetPassword(this.resetForm.value).subscribe({
        next: (response) => {
          this.apiMessage = response?.message || 'Mot de passe réinitialisé !';
          this.newPassword = response?.data || '';
        },
        error: (error) => {
          this.apiMessage = error?.error?.message || 'Erreur de réinitialisation';
          this.newPassword = '';
        }
      });
    } else {
      this.resetForm.markAllAsTouched();
    }
  }
}
