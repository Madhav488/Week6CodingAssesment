import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  template: `
    <h1>Angular Assignment</h1>
    <router-outlet></router-outlet>
  `,
})
export class App {
  protected readonly title = signal('Week6CodingAssesment');
}
