import { Injectable } from '@angular/core';

export interface Caja {
  id: number;
  name: string;
  position: number;
}

@Injectable({
  providedIn: 'root'
})
export class OrdenarService {

  private cajas: Caja[] = [
    {
      id: 1,
      name: 'Pikachu',
      position: 1
    },
    {
      id: 2,
      name: 'Charizard',
      position: 2
    },
    {
      id: 3,
      name: 'Bulbasaur',
      position: 3
    }
  ];

  constructor() { }

  getCajas(): Caja[] {
    return this.cajas;
  }

  agregarCaja(caja: Caja): void {
    this.cajas.push(caja);
  }

  eliminarCaja(id: number): void {
    this.cajas = this.cajas.filter(caja => caja.id !== id);
  }

  moverArriba(id: number): void {
    const index = this.cajas.findIndex(caja => caja.id === id);

    if (index <= 0) {
      return;
    }

    const cajaActual = this.cajas[index];
    const cajaAnterior = this.cajas[index - 1];

    this.cajas[index - 1] = cajaActual;
    this.cajas[index] = cajaAnterior;

    this.actualizarPosiciones();
  }

  moverAbajo(id: number): void {
    const index = this.cajas.findIndex(caja => caja.id === id);

    if (index === -1 || index >= this.cajas.length - 1) {
      return;
    }

    const cajaActual = this.cajas[index];
    const cajaSiguiente = this.cajas[index + 1];

    this.cajas[index] = cajaSiguiente;
    this.cajas[index + 1] = cajaActual;

    this.actualizarPosiciones();
  }

  private actualizarPosiciones(): void {
    this.cajas.forEach((caja, index) => {
      caja.position = index + 1;
    });
  }
}