import { Component, inject, signal } from '@angular/core';
import { TypeModel } from '../models/type-model';
import { TypeService } from '../services/type-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-type',
  imports: [RouterLink],
  templateUrl: './type.html',
  styleUrl: './type.css',
})
export class Type {
  protected types = signal<TypeModel[]>([]);
  private typeService = inject(TypeService);
  //private httpClient = inject(HttpClient);

  //IOC
  /*public constructor(private http: HttpClient) {

  }*/

  //Initialize
  ngOnInit() {
    this.getAll();
  }

  public getAll() {
    this.typeService.getAll().subscribe((value) => this.types.set(value));
  }

  public delete(id: any) {
    this.typeService.delete(id).subscribe((value) => this.getAll());
  }
}
