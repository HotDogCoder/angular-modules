import { Component, Input } from '@angular/core';
import { SeleccionarService } from '../../services/seleccionar.service';
import { Caja } from '../../services/ordenar.service';

@Component({
  selector: 'app-caja',
  templateUrl: './caja.component.html',
  styleUrls: ['./caja.component.css']
})
export class CajaComponent {

  @Input() caja!: Caja;

  constructor(
    private seleccionarService: SeleccionarService
  ) {}

  seleccionar(): void {
    this.seleccionarService.seleccionarCaja(this.caja);
  }
}