import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular';
import { Auth } from '../core/auth';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel],
})
export class TabsPage {
  constructor(private auth: Auth, private router: Router) {}

  logout(): void {
    this.auth.logout();
    // replaceUrl so the back button cannot return to the tabs after logging out
    this.router.navigate(['/home'], { replaceUrl: true });
  }
}
