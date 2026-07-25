import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProductModel } from '../models/product-model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {

    private httpClient = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/products`;

    getAll(){
      return this.httpClient.get<{ data: ProductModel[] }>(this.apiUrl);
    }

    getOne(id: number){
      return this.httpClient.get<{ data: ProductModel }>(`${this.apiUrl}/${id}`);
    }

    delete(id: number){
      return this.httpClient.delete(`${this.apiUrl}/${id}`);
    }

    save(product: any){
      return this.httpClient.post<{ data: ProductModel }>(this.apiUrl, product);
    }

    update(id: number, product: any){
      return this.httpClient.put<{ data: ProductModel }>(`${this.apiUrl}/${id}`, product);
    }

}
