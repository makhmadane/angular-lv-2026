import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TypeModel } from '../models/type-model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TypeService {

    private httpClient = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/types`;

    getAll(){
      return this.httpClient.get<{ data: TypeModel[] }>(this.apiUrl);
    }

    delete(id: number){
      return this.httpClient.delete(`${this.apiUrl}/${id}`);
    }

    save(type: any){
      return this.httpClient.post<{ data: TypeModel }>(this.apiUrl, type);
    }

}
