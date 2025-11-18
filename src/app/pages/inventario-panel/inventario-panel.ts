import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importa CommonModule

@Component({
  selector: 'app-mesero-panel',
  standalone: true,
  imports: [CommonModule], // Añade CommonModule
  templateUrl: './inventario-panel.html', // Asegúrate que el nombre coincida
  styleUrl: './inventario-panel.css' // Asegúrate que el nombre coincida
})
export class InventarioPanelComponent {
  // ¡Ahora la clase "MeseroPanelComponent" existe y se exporta!
}