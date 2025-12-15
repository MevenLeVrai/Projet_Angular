import {Component} from '@angular/core';
import {FormBuilder, FormGroup, Validators, ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {AuthService, InsriptionData} from '../../services/auth-services/auth-services';

@Component({
  selector: 'app-inscription',
  imports: [CommonModule, ReactiveFormsModule,],
  templateUrl: './inscription.html',
  styleUrl: './inscription.scss'
})
export class Inscription {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      passwordConfirm: ['', Validators.required],
      pseudo: ['', Validators.required],
      cityCode: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]], // Pattern de 5 chiffres
      city: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^0\d{9}$/)]] // Pattern commence par 0 suivis 9 chiffres
    }, {validators: this.passwordsMatchValidator});
  }

  // vérifie que la confirmation du mdp est la même que le mdp
  passwordsMatchValidator(form: FormGroup) {
    return form.get('password')?.value === form.get('passwordConfirm')?.value
      ? null
      : {mismatch: true};
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.authService.register(this.registerForm.value).subscribe({
        next: (response) => {
          // Succès : par exemple, redirige ou affiche un message
          alert('Inscription réussie !');
        },
        error: (err) => {
          // Erreur : affiche le message fourni par l'API
          alert('Erreur : ' + (err?.error?.message || 'Inconnue'));
        }
      });
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}
