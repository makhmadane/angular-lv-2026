import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProductModel } from '../models/product-model';
import { ProductService } from '../services/product-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TypeService } from '../services/type-service';

@Component({
  selector: 'app-add-type',
  imports: [ReactiveFormsModule],
  templateUrl: './addType.html',
  styleUrl: './type.css',
})
export class AddType {
  private typeService = inject(TypeService);
  private router = inject(Router);

  typeForm = new FormGroup({
    libelle: new FormControl('',[Validators.required]),
  });


  save(){

    if(this.typeForm.valid) {
      this.typeService.save(this.typeForm.value).subscribe(
        res => {
          console.log("success");
          this.router.navigate(['/type']);
        }
      )
    }

  }
}
