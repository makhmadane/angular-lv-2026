import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ProductModel } from '../models/product-model';
import { ProductService } from '../services/product-service';
import { TypeModel } from '../models/type-model';
import { TypeService } from '../services/type-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  imports: [ReactiveFormsModule],
  templateUrl: './addProduct.html',
  styleUrl: './product.css',
})
export class AddProduct {
  private productService = inject(ProductService);
  private typeService = inject(TypeService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  protected productId = signal<number | null>(null);
  protected types = signal<TypeModel[]>([]);
  protected serverErrors = signal<Record<string, string[]>>({});

  productForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    description: new FormControl(''),
    prixe: new FormControl('',  [Validators.required]),
    type_id: new FormControl('', [Validators.required]),
  });

  ngOnInit() {
    this.typeService.getAll().subscribe((res) => this.types.set(res.data));

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productId.set(+id);
      this.productService.getOne(+id).subscribe((res) =>
        this.productForm.patchValue({
          ...res.data,
          prixe: String(res.data.prixe),
          type_id: res.data.type_id != null ? String(res.data.type_id) : '',
        })
      );
    }
  }

  protected fieldError(field: string): string | null {
    const errors = this.serverErrors()[field];
    return errors?.length ? errors[0] : null;
  }

  save(){
    if (!this.productForm.valid) {
      return;
    }
    this.serverErrors.set({});

    const id = this.productId();
    const request = id
      ? this.productService.update(id, this.productForm.value)
      : this.productService.save(this.productForm.value);

    request.subscribe({
      next: () => this.router.navigate(['/product']),
      error: (err: HttpErrorResponse) => {
        if (err.status === 422) {
          this.serverErrors.set(err.error?.errors ?? {});
        }
      },
    });
  }
}
