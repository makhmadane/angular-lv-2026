import { TypeModel } from './type-model';

export interface ProductModel {
  id?: number;
  name: string;
  description: string;
  prixe: number;
  type:TypeModel;
}
