import { Routes } from '@angular/router';
import { Product } from './product/product';
import { Assurance } from './assurance/assurance';
import { AddProduct } from './product/addProduct';
import { Type } from './type/type';
import { AddType } from './type/addType';

export const routes: Routes = [
  {path:'', redirectTo: 'product', pathMatch: 'full'},

  { path: 'product', component : Product},
  { path: 'addProduct', component : AddProduct},


  { path: 'type', component : Type },
  { path: 'addType', component : AddType },

];
