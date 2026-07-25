import { Component, inject, signal } from '@angular/core';
import { TypeModel } from '../models/type-model';
import { TypeService } from '../services/type-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-type',
  imports: [ReactiveFormsModule],
  templateUrl: './type.html',
  styleUrl: './type.css',
})
export class Type {
  protected types = signal<TypeModel[]>([]);
  private typeService = inject(TypeService);

  typeForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
  });

  ngOnInit() {
    this.getAll();
  }

  public getAll() {
    this.typeService.getAll().subscribe((res) => this.types.set(res.data));
  }

  public save() {
    if (!this.typeForm.valid) {
      return;
    }
    this.typeService.save(this.typeForm.value).subscribe(() => {
      this.typeForm.reset();
      this.getAll();
    });
  }

  public delete(id: number) {
    if (!confirm('Supprimer ce type ?')) {
      return;
    }
    this.typeService.delete(id).subscribe(() => this.getAll());
  }
}
