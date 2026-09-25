import { Component } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { NavItem } from 'src/app/core/interfaces/NavItem';
import { Router } from '@angular/router';
import { TokenService } from 'src/app/core/services/token.service';
import { Caja } from 'src/app/shared/cajas/services/ordenar.service';
import { SeleccionarService } from 'src/app/shared/cajas/services/seleccionar.service';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.scss']
})
export class SidenavComponent {
  isCollapsed: boolean = true;
  navItemList: NavItem[] = [
    {
      id: 1,
      text: 'Productos',
      route: '/dashboard/products',
      icon: 'person'
    },
    {
      id: 2,
      text: 'Example Index',
      route: '/example/posts/index',
      icon: 'person'
    },
  ];
  logout() {
    console.log('logout');
    this.tokenService.logOut();
    this.router.navigate(['/auth/login']);
  }

  go(route: string) {
    console.log('go');
    this.router.navigate([route]);
  }

  open() {
    this.isCollapsed = !this.isCollapsed;

  }

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

  constructor(
    private breakpointObserver: BreakpointObserver,
    private router: Router,
    private tokenService: TokenService,
    private seleccionarService: SeleccionarService
  ) {}

  cajaSeleccionada: Caja | null = null;

  ngOnInit(): void {
    this.seleccionarService.cajaSeleccionada$
      .subscribe(caja => {
        this.cajaSeleccionada = caja;
      });
  }

}
