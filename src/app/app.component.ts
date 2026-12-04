// ============================================================
// app.component.ts - COMPONENTE RAÍZ (SOLO LÓGICA)
// ============================================================
// Ejercicio 1: la lógica vive aquí, la vista en app.component.html
// y los estilos en app.component.css. Cada archivo tiene una
// única responsabilidad.
//
// El @Component({...}) "decora" la clase y le dice a Angular:
//   - selector: nombre de la etiqueta HTML (<app-root>)
//   - standalone: este componente se usa solo (no necesita módulos)
//   - templateUrl: archivo HTML con la vista
//   - styleUrls: archivo(s) CSS con los estilos
// ============================================================

import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';       // Necesario para [(ngModel)]
import { SaludoComponent } from './saludo/saludo.component';
import { ListaComponent } from './lista/lista.component';

@Component({
  selector: 'app-root',                  // <app-root> en index.html
  standalone: true,                       // Componente independiente (Angular moderno)
  imports: [FormsModule, SaludoComponent, ListaComponent], // Otros componentes/módulos que usa la plantilla
  templateUrl: './app.component.html',    // La vista (HTML) ahora vive en su propio archivo
  styleUrls: ['./app.component.css'],     // Los estilos (CSS) ahora viven en su propio archivo
})
export class AppComponent {
  // -------- DATOS (estado del componente) --------

  // Con "signal" Angular sabe CUÁNDO cambia el dato y actualiza la vista.
  // Piensa en un signal como una variable "reactiva".
  contador = signal(0);

  titulo = 'Hola, este es tu primer proyecto Angular.';

  // Ejercicio 5: color de fondo que el padre manda a los hijos como variable CSS.
  colorFondo = '#e3f2fd';

  // Ejercicio 3: array que se pasa al componente <app-lista>.
  elementos = ['Angular', 'TypeScript', 'Signals', 'Componentes', 'Servicios'];

  // -------- MÉTODOS (comportamiento) --------

  cambiarTitulo() {
    this.titulo = '¡El título ha cambiado! Has hecho clic a las ' + new Date().toLocaleTimeString();
  }

  // Se ejecuta cuando el componente hijo (<app-saludo>) emite el evento "incrementar"
  contadorActualizado(nuevoValor: number) {
    this.contador.set(nuevoValor);
  }

  // Ejercicio 4: vuelve a poner el contador a 0.
  resetear() {
    this.contador.set(0);
  }
}
