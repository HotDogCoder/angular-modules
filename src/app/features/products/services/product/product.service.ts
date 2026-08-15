import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { Product, ProductRequest, ProductResponse } from '../../interfaces/Product';
import { Observable } from 'rxjs/internal/Observable';
import { Page, ProductPage } from 'src/app/core/interfaces/Page';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private product: BehaviorSubject<ProductRequest> = new BehaviorSubject<ProductRequest>({
    id: 0,
    descriptionProduct: '',
    categoryId: '',
    stock: 0,
    sucursalId: 0,
    brutoVent: 0,
    merchantId: 0
  });
  public product$ = this.product.asObservable();

  setProduct(product: Product){
    var merchantId = this.getProviderId();
    var productRequest: ProductRequest = {
      id: product.id,
      descriptionProduct: product.description,
      categoryId: product.category,
      stock: product.stock,
      sucursalId: 2,
      brutoVent: product.brutoVent,
      merchantId: merchantId
    }
    this.product.next(productRequest);
  }

  setProviderId(providerId: number){
    sessionStorage.setItem('providerId', providerId.toString());
  }

  getProviderId(): number{
    return Number(sessionStorage.getItem('providerId'));
  }

  getProduct(): ProductRequest{
    //console.log("data data data",this.product.getValue())
    return this.product.getValue();
  }

  constructor(private httpClient: HttpClient) { }

  public listProduct(
    page: number,pageSize: number,columnOrder: string,merchantId: number,description: string,categoryId: string,sucursalId: string
  ): Observable<ProductPage> {
    let url = `https://localhost:7057/api/v1/Provider/detail?$filter=page+eq+${page}+and+pageSize+eq+${pageSize}+and+columnOrder+eq+${columnOrder}+and+merchantId+eq+${merchantId}+and+description+eq+${description}`;
    
    if (categoryId !== null) {
      url += `+and+categoryId+eq+${categoryId}`;
    }
    if (sucursalId !== null) {
      url += `+and+sucursalId+eq+${sucursalId}`;
    }

    return this.httpClient.get<ProductPage>(url);
    
  }

  public createProduct(product: ProductRequest): Observable<ProductResponse> {
    return this.httpClient.post<ProductResponse>(`https://localhost:7057/api/v1/Product/create`, product);
  }

  public updateProduct(product: ProductRequest): Observable<ProductResponse> {
    return this.httpClient.get<ProductResponse>(`https://localhost:7057/api/v1/Product/update?$filter=productId+eq+${product.id}+and+description+eq+${product.descriptionProduct}+and+categoryId+eq+${product.categoryId}+and+stock+eq+${product.stock}+and+sucursalId+eq+${product.sucursalId}+and+brutoVent+eq+${product.brutoVent}+and+impuestoVent+eq+18+and+merchantId+eq+${product.merchantId}`);
  }

}
