import { Component } from '@angular/core';
import { IonContent, IonItem, IonInput, IonButton } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Auth } from '../core/auth';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent, IonItem, IonInput, IonButton, FormsModule],
})
export class HomePage {

  username = '';
  password = '';
  errorMessage = '';

  constructor(private auth: Auth) {}

  onLogin() {
    console.log('CLICK DETECTADO');
    this.auth.login(this.username, this.password).subscribe({
      next: (user) => {
        console.log('Login exitoso:', user);
        this.errorMessage = '';
      },
      error: (err) => {
        console.error('Error de login:', err);
        this.errorMessage = 'Usuario o contraseña incorrectos';
      }
    });
  }

}
