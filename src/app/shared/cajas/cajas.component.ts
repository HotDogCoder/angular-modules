import { Component, OnInit } from '@angular/core';
import { Caja, OrdenarService } from './services/ordenar.service';

@Component({
  selector: 'app-cajas',
  templateUrl: './cajas.component.html',
  styleUrls: ['./cajas.component.css']
})
export class CajasComponent implements OnInit {

  mensaje: string = '';

  recibirSeleccion(nombre: string): void {
    this.mensaje = `Seleccionaste: ${nombre}`;
  }

  cajas: Caja[] = [];

  constructor(
    private ordenarService: OrdenarService
  ) {}

  ngOnInit(): void {
    this.cajas = this.ordenarService.getCajas();
  }

  moverArriba(id: number): void {
    this.ordenarService.moverArriba(id);
    this.cajas = this.ordenarService.getCajas();
  }

  moverAbajo(id: number): void {
    this.ordenarService.moverAbajo(id);
    this.cajas = this.ordenarService.getCajas();
  }
}