import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Assurance } from './assurance/assurance';
import { Type } from './type/type';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Assurance, Type],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('front-gestion-assur');
}
