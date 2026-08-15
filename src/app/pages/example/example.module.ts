import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ExampleRoutingModule } from './example-routing.module';
import { AppNavigationModule } from 'src/app/shared/app-navigation/app-navigation.module';
import { WrapperComponent } from './components/wrapper/wrapper.component';
import { AppDisplayModule } from 'src/app/shared/app-display/app-display.module';

@NgModule({
  declarations: [
    WrapperComponent
  ],
  imports: [
    CommonModule,
    ExampleRoutingModule,
    AppNavigationModule,
    AppDisplayModule
  ]
})
export class ExampleModule { }
