import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CajasComponent } from './cajas/cajas.component';
import { CajaComponent } from './cajas/components/caja/caja.component';

@NgModule({
  declarations: [
    CajasComponent,
    CajaComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    CajasComponent
  ],
})
export class SharedModule { }
