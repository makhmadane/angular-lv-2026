import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-assurance',
  imports: [FormsModule],
  templateUrl: './assurance.html',
  styleUrl: './assurance.css',
})
export class Assurance {
  //signal

  nom = signal('DIOP');
  prenom = signal('Moussa');
  age = signal(12);
  verif = signal(true);

  tabBooks = signal([
    { id: 1, titre: 'Premier article', prix :1000 },
    { id: 2, titre: 'Deuxieme article', prix : 2000 },
    { id: 3, titre: 'Troisieme article', prix : 2000 },
  ]);

  constructor() {
    // this.print();
  }

  print() {
    this.nom.set('fall');
    alert(`Hi ${this.nom} - ${this.prenom} - ${this.age} ! `);
  }
}
