import { Component } from '@angular/core';
import { IonContent, IonItem, IonInput, IonButton } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent, IonItem, IonInput, IonButton, FormsModule],
})
export class HomePage {

  username = '';
  password = '';

  constructor() {}

  onLogin() {
    console.log('Usuario:', this.username);
    console.log('Contraseña:', this.password);
  }

}
