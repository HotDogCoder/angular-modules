import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth-wrapper',
  templateUrl: './auth-wrapper.component.html',
  styleUrls: ['./auth-wrapper.component.scss']
})
export class AuthWrapperComponent implements OnInit {
  dark: boolean = false;
  constructor(
    private router: Router,
  ) { }

  ngOnInit(): void {
  }

  login() {
    console.log('login');
    this.router.navigate(['/auth/login']);
  }

  provider() {
    console.log('provider');
    this.router.navigate(['/auth/provider']);
  }

}
