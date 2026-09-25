import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Caja } from './ordenar.service';

@Injectable({
  providedIn: 'root'
})
export class SeleccionarService {

  private cajaSeleccionadaSubject =
    new BehaviorSubject<Caja | null>(null);

  cajaSeleccionada$: Observable<Caja | null> =
    this.cajaSeleccionadaSubject.asObservable();

  seleccionarCaja(caja: Caja): void {
    this.cajaSeleccionadaSubject.next(caja);
  }

  limpiarSeleccion(): void {
    this.cajaSeleccionadaSubject.next(null);
  }
}