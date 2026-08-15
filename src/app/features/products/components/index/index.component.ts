import { Component, OnInit, ViewChild } from '@angular/core';
import { Page, ProductPage } from 'src/app/core/interfaces/Page';
import { Product, ProductRequest } from '../../interfaces/Product';
import { ProductService } from '../../services/product/product.service';
import { Filtro } from 'src/app/core/interfaces/Filtro';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { CreateComponent } from '../create/create.component';
import { EditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {
  @ViewChild(MatPaginator) paginator: MatPaginator;
  
  page: ProductPage = {
    results: [],
    currentPage: 1,
    pageCount: 0,
    pageSize: 0,
    rowCount: 0
  };

  filtro: Filtro = {
    body: 3,
    page: 0,
    pageSize: 1
  }

  products: Product[] =[];

  constructor(
    private productService: ProductService,
    private dialog: MatDialog
  ) { }

  dummy_product: ProductRequest = null

  ngOnInit(): void {
    console.log('index ya cargó amigo');
    var merchantId = this.productService.getProviderId();
    console.log('merchantId', merchantId);
    this.cargarChats(merchantId);
  }

  displayedColumns: any[] = ['id','description','category', 'stock', 'sucursal', 'brutoVent', 'impuestoVent', 'actions']

  PageEvent($event) {
    console.log('PageEvent', $event);
    this.cargarChats(this.dummy_product.merchantId);
    console.log($event);
  }

  delete(product: Product) {
    console.log(product);
    this.page.results = this.page.results.filter(p => p.id !== product.id);
  }

  init_state: ProductPage = {
    results: [
    ],

    currentPage: 1,
    pageCount: 4,
    pageSize: 10,
    rowCount: 10,
  }

  cargarChats(merchantId:number): void {
    this.page = this.init_state;
    this.productService.listProduct(
      this.page.currentPage,
      this.page.pageSize,
      'Id',
      merchantId,
      null,
      'null',
      'null'
    ).subscribe(
      data => {
        this.page = data;
        console.log(this.products);
      },
      err => {
        console.log(err);
      }
    );
  }

  create() {
    console.log('create');
    const dialogRef = this.dialog.open(CreateComponent);
    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
      var merchantId = this.productService.getProviderId();
      console.log('merchantId', merchantId);
      this.cargarChats(merchantId);
    });
    // ...
  }

  edit(product: Product) {
    console.log('edit', product);
    this.productService.setProduct(product);
    const dialogRef = this.dialog.open(EditComponent, {
      data: this.productService.getProduct() // Pasando el producto al diálogo
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
      var merchantId = this.productService.getProviderId();
      console.log('merchantId', merchantId);
      this.cargarChats(merchantId);
    });
    // ...
  }

}
