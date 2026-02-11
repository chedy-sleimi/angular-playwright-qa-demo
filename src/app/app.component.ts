import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Important pour le *ngIf

@Component({
  selector: 'app-root',
  standalone: true, // Angular moderne
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // Variable pour afficher ou cacher le message
  messageVisible = false;

  envoyer(event: Event) {
    event.preventDefault(); // Empêche de recharger la page
    this.messageVisible = true; // Affiche le message de succès
  }
}