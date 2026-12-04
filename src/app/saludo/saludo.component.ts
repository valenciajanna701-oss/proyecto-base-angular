// ============================================================
// saludo.component.ts - COMPONENTE HIJO DE EJEMPLO (SOLO LÓGICA)
// ============================================================
// Ejercicio 1: la vista está en saludo.component.html y los
// estilos en saludo.component.css.
//
// Este componente muestra cómo:
//   - Recibir datos del padre (con @Input)
//   - Enviar eventos al padre (con @Output + EventEmitter)
// ============================================================

import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-saludo',                // Se usa como <app-saludo>...</app-saludo>
  standalone: true,
  templateUrl: './saludo.component.html',
  styleUrls: ['./saludo.component.css'],
})
export class SaludoComponent {
  // @Input  -> el PADRE nos manda este dato
  // En el HTML del padre se ve así: <app-saludo [contador]="valor"></app-saludo>
  @Input() contador: number = 0;

  // @Output -> nosotros emitimos un evento hacia el PADRE
  // En el HTML del padre se ve así: <app-saludo (incrementar)="..."></app-saludo>
  @Output() incrementar = new EventEmitter<number>();

  sumar() {
    // Cuando emitimos, el padre recibe el nuevo valor y decide qué hacer.
    this.incrementar.emit(this.contador + 1);
  }
}
