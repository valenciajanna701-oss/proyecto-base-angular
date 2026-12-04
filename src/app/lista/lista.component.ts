// ============================================================
// lista.component.ts - COMPONENTE QUE MUESTRA UNA LISTA
// ============================================================
// Ejercicio 3: recibe un array por @Input y lo pinta con @for.
// ============================================================

import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-lista',
  standalone: true,
  templateUrl: './lista.component.html',
  styleUrls: ['./lista.component.css'],
})
export class ListaComponent {
  // @Input -> el PADRE nos manda el array a mostrar.
  // En el HTML del padre: <app-lista [elementos]="miArray"></app-lista>
  @Input() elementos: string[] = [];
}
