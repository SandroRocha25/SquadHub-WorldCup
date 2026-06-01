import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader,
  IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterOutlet,
  IonHeader, IonToolbar, IonTitle } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { globeOutline, personOutline } from 'ionicons/icons';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterLink, RouterLinkActive,
    IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader,
    IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterOutlet,
    IonHeader, IonToolbar, IonTitle
  ],
  templateUrl: './app.component.html',
})
export class AppComponent {
  constructor() {
    addIcons({ globeOutline, personOutline });
  }
}