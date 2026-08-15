import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  {
    path: 'example',
    loadChildren: () => import('./pages/example/example.module').then(m => m.ExampleModule),
    canActivate: [AuthGuard], data: {expectedRol: ['admin', 'user']}
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./pages/dashboard/dashboard.module').then(m => m.DashboardModule),
    canActivate: [AuthGuard], data: {expectedRol: ['admin', 'user']}
  },
  {
    path: 'client',
    loadChildren: () => import('./pages/client/client.module').then(m => m.ClientModule),
    canActivate: [AuthGuard], data: {expectedRol: ['admin', 'user']}
  },
  {
    path: '',
    loadChildren: () => import('./pages/default/default.module').then(m => m.DefaultModule),
    canActivate: [AuthGuard], data: {expectedRol: ['admin', 'user']}
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'audio',
    loadChildren: () => import('./features/audio/audio.module').then(m => m.AudioModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
