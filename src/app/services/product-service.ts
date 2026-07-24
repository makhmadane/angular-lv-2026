import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProductModel } from '../models/product-model';

@Service()
export class ProductService {

    private httpClient = inject(HttpClient);


    getAll(){
      return  this.httpClient.get<ProductModel[]>('http://localhost:8000/api/products');
    }

    delete(id: number){
     return  this.httpClient.delete(`http://localhost:8000/api/products/${id}`);
    }

    save(product: any){
      return  this.httpClient.post(`http://localhost:8000/api/products`, product);
    }



}
