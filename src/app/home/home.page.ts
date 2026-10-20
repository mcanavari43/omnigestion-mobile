import { Component, ChangeDetectorRef } from '@angular/core';
import { IonContent, IonItem, IonInput, IonButton, IonText } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auth } from '../core/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent, IonItem, IonInput, IonButton, IonText, CommonModule, FormsModule],
})
export class HomePage {

  username = '';
  password = '';
  errorMessage = '';

  constructor(private auth: Auth, private router: Router, private cdr: ChangeDetectorRef) {}

  onLogin() {
    this.auth.login(this.username, this.password).subscribe({
      next: () => {
        this.errorMessage = '';
        this.router.navigate(['/tabs/stock']);
      },
      error: (err) => {
        console.error('Error de login:', err);
        this.errorMessage = err.error?.message ?? 'Usuario o contraseña incorrectos';
        this.cdr.detectChanges();
      }
    });
  }

}
