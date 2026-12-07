import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonIcon } from '@ionic/angular';
import { Auth } from './auth';

// "Salir" button for the page toolbars (top right), so it cannot be tapped by mistake from the tab bar.
@Component({
  selector: 'app-logout-button',
  imports: [IonButton, IonIcon],
  template: `
    <ion-button (click)="logout()" aria-label="Cerrar sesión">
      <ion-icon slot="start" name="log-out-outline"></ion-icon>
      Salir
    </ion-button>
  `,
})
export class LogoutButton {
  constructor(private auth: Auth, private router: Router) {}

  logout(): void {
    this.auth.logout();
    // replaceUrl so the back button cannot return to the app after logging out
    this.router.navigate(['/home'], { replaceUrl: true });
  }
}
