import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginUser } from 'src/app/core/interfaces/LoginUser';
import { AuthService } from 'src/app/core/services/auth.service';
import { TokenService } from 'src/app/core/services/token.service';
import { ProductService } from '../../services/product/product.service';
import { MatDialogRef } from '@angular/material/dialog';
import { ProductRequest, ProductResponse } from '../../interfaces/Product';
import { on } from 'events';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']
})
export class CreateComponent implements OnInit {
  myForm: FormGroup;
  isLogged = false;
  isLoginFail = false;
  loginuser: LoginUser;
  roles: string[] = [];
  errMsj: string;
  
  constructor(
    private tokenService: TokenService,
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private productService: ProductService,
    public dialogRef: MatDialogRef<CreateComponent>
  ) { }

  ngOnInit(): void {
    if(this.tokenService.getToken()){
      this.isLogged = true;
      this.isLoginFail = false;
      this.roles = this.tokenService.getAuthorities();
    }
    var merchantId = this.productService.getProviderId();
    this.myForm = this.fb.group({
      descriptionProduct: ['description de ejemplo',[Validators.required]],
      categoryId: [1,[Validators.required]],
      stock: [1,[Validators.required]],
      sucursalId: [1,[Validators.required]],
      brutoVent: [12.0,[Validators.required]],
      merchantId: [merchantId,[Validators.required]],
    });
    
  }

  get descriptionProduct() { return this.myForm.get('descriptionProduct');}
  get categoryId() { return this.myForm.get('categoryId');}
  get stock() { return this.myForm.get('stock');}
  get sucursalId() { return this.myForm.get('sucursalId');}
  get brutoVent() { return this.myForm.get('brutoVent');}
  get merchantId() { return this.myForm.get('merchantId');}

  onSave(data: ProductResponse) {
    // ... lógica para guardar o procesar los datos
  
    // Cerrar el diálogo y enviar los datos de respuesta
    this.dialogRef.close(data);
  }

  //Form State
  loading = false;
  success = false;

  async submitHandler() {
    console.log('login existoso');
    this.loading = true;
    const formValue = this.myForm.value;
    //CAMBIAR COMENTAR
    // this.router.navigate(['/auth']);
    

    //DEJAR ASI
    this.productService.createProduct(formValue).subscribe(
      async (data) =>{
        console.log('data: ', data)
        if(data.success == true && data.status == 200){
          
          this.isLogged = true;
          this.isLoginFail= false;
          this.errMsj = data.message;
          this.onSave(data);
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
