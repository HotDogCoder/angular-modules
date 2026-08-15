import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginUser } from 'src/app/core/interfaces/LoginUser';
import { AuthService } from 'src/app/core/services/auth.service';
import { TokenService } from 'src/app/core/services/token.service';
import { ProductService } from 'src/app/features/products/services/product/product.service';

@Component({
  selector: 'app-create-provider',
  templateUrl: './create-provider.component.html',
  styleUrls: ['./create-provider.component.css']
})
export class CreateProviderComponent implements OnInit {

  myForm: FormGroup;
  isLogged = false;
  isLoginFail = false;
  loginuser: LoginUser;
  roles: string[] = [];
  errMsj: string;

  constructor
  (
    private tokenService: TokenService,
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private productService: ProductService
    
  ) { }

  ngOnInit(): void {

    if(this.tokenService.getToken()){
      this.isLogged = true;
      this.isLoginFail = false;
      this.roles = this.tokenService.getAuthorities();
    }


    this.myForm = this.fb.group({
      vendorNumber: ['20609764334',[Validators.required]],
      vendorName: ['ACID JELLY SAC',[Validators.required]],
      address: ['JR. Badajoz 315',[Validators.required]],
      rubro: ['Transportes',[Validators.required]],
      email: ['jorgehospinalflores@gmail.com',[Validators.required, Validators.email]],
      contactName: ['dummie',[Validators.required]],
      contactNumber: ['966153268',[Validators.required]],
      observations: ['No tiene observación',[Validators.required]],
    });
  }

  get vendorNumber() { return this.myForm.get('vendorNumber');}
  get vendorName() { return this.myForm.get('vendorName');}
  get address() { return this.myForm.get('address');}
  get rubro() { return this.myForm.get('rubro');}
  get email() { return this.myForm.get('email');}
  get contactName() { return this.myForm.get('contactName');}
  get contactNumber() { return this.myForm.get('contactNumber');}
  get observations() { return this.myForm.get('observations');}

  //Form State
  loading = false;
  success = false;


  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async submitHandler() {
    console.log('login existoso');
    this.loading = true;
    const formValue = this.myForm.value;
    //CAMBIAR COMENTAR
    // this.router.navigate(['/auth']);
    

    //DEJAR ASI
    this.authService.registerProvider(formValue).subscribe(
      async (data) =>{
        console.log('data: ', data)
        if(data.success == true && data.status == 200){
          
          this.isLogged = true;
          this.isLoginFail= false;
          this.errMsj = data.message;
          this.productService.setProviderId(data.providerId);
          await this.sleep(1000);
          this.router.navigate(['/auth/login']);
        } else {
          this.isLogged = false;
          this.isLoginFail= true;
          this.errMsj = data.message;
        }
        /*
        {
          "success": true,
          "status": 200,
          "message": "The provider was successfully registered"
        }
        */
        
      },
      err =>{
        this.isLogged = false;
        this.isLoginFail= true;
        this.errMsj = err.error.mensaje;
        console.log(err.error.message);
        
      }
    );
  }

}
