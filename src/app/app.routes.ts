import { Routes } from '@angular/router';
import { Product } from './product/product';
import { Assurance } from './assurance/assurance';
import { AddProduct } from './product/addProduct';
import { Type } from './type/type';
import { Login } from './auth/login';
import { Register } from './auth/register';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {path:'', redirectTo: 'product', pathMatch: 'full'},

  { path: 'login', component : Login },
  { path: 'register', component : Register },

  { path: 'product', component : Product, canActivate: [authGuard] },
  { path: 'addProduct', component : AddProduct, canActivate: [authGuard] },
  { path: 'editProduct/:id', component : AddProduct, canActivate: [authGuard] },
  { path: 'type', component : Type, canActivate: [authGuard] },

];
