import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProductModel } from '../models/product-model';
import { TypeModel } from '../models/type-model';

@Service()
export class TypeService {


  API_URL = 'http://localhost:8000/api/types';

  private httpClient = inject(HttpClient);


  getAll(){
    return  this.httpClient.get<TypeModel[]>(this.API_URL);
  }

  delete(id: number){
    return  this.httpClient.delete(this.API_URL+`/${id}`);
  }

  save(product: any){
    return  this.httpClient.post(this.API_URL, product);
  }


}
