import { Component, inject } from '@angular/core'; // <-- Importa 'inject'
import { RouterLink, RouterLinkActive } from '@angular/router';

// Importa el servicio de Diego (asegúrate de que la ruta sea correcta)
import { AuthService } from '../../services/auth'; // <-- Sin '.service'

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [ RouterLink, RouterLinkActive ],
  templateUrl: './sidebar.html', // <-- Usando el nombre de archivo simple
  styleUrl: './sidebar.css'       // <-- Usando el nombre de archivo simple
})
export class SidebarComponent {

  // 1. Inyecta el AuthService para poder usarlo
  private authService = inject(AuthService);

  // 2. ¡AQUÍ ESTÁ LA FUNCIÓN QUE FALTABA!
  // Esta es la función que el botón (click)="logout()" está buscando.
  logout() {
    this.authService.logout();
  }
}