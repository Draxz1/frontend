import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importa CommonModule

@Component({
  selector: 'app-cocina-panel',
  standalone: true,
  imports: [CommonModule], // Añade CommonModule
  templateUrl: './cocina-panel.html', // Asegúrate que el nombre coincida
  styleUrl: './cocina-panel.css' // Asegúrate que el nombre coincida
})
export class CocinaPanelComponent {
  // ¡Ahora la clase "MeseroPanelComponent" existe y se exporta!
}