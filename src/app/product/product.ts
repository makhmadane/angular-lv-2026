import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProductModel } from '../models/product-model';
import { ProductService } from '../services/product-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  protected products = signal<ProductModel[]>([]);
  private productService = inject(ProductService);
  //private httpClient = inject(HttpClient);

  //IOC
  /*public constructor(private http: HttpClient) {

  }*/

  //Initialize
  ngOnInit() {
    this.getAll();
  }

  public getAll() {
    this.productService.getAll().subscribe((value) => this.products.set(value.data));
  }

  public delete(id: number) {
    if (!confirm('Supprimer ce produit ?')) {
      return;
    }
    this.productService.delete(id).subscribe((value) => this.getAll());
  }
}
