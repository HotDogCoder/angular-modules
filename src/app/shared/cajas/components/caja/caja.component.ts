import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-caja',
  templateUrl: './caja.component.html',
  styleUrls: ['./caja.component.scss']
})
export class CajaComponent {

  @Input() nombre: string = '';

  @Output() seleccionado = new EventEmitter<string>();

  seleccionar(): void {
    this.seleccionado.emit(this.nombre);
  }
}