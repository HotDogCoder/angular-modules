import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginUser } from 'src/app/core/interfaces/LoginUser';
import { AuthService } from 'src/app/core/services/auth.service';
import { TokenService } from 'src/app/core/services/token.service';
import { ProductService } from '../../services/product/product.service';
import { ProductRequest, ProductResponse } from '../../interfaces/Product';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent implements OnInit {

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
    public dialogRef: MatDialogRef<EditComponent>,

    @Inject(MAT_DIALOG_DATA) public data: ProductRequest
  ) { }

  dummie_product: ProductRequest = null

  ngOnInit(): void {
    var merchantId = this.productService.getProviderId();
    if(this.tokenService.getToken()){
      this.isLogged = true;
      this.isLoginFail = false;
      this.roles = this.tokenService.getAuthorities();
    }
    var merchantId = this.productService.getProviderId();
    console.log('data data data', this.data)
    this.myForm = this.fb.group({
      id: [this.data.id,[Validators.required]],
      descriptionProduct: [this.data.descriptionProduct,[Validators.required]],
      categoryId: [1,[Validators.required]],
      stock: [this.data.stock,[Validators.required]],
      sucursalId: [this.data.sucursalId,[Validators.required]],
      brutoVent: [this.data.brutoVent,[Validators.required]],
      merchantId: [merchantId,[Validators.required]],
    });
  }

  get id() { return this.myForm.get('id');}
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
    this.productService.updateProduct(formValue).subscribe(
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
