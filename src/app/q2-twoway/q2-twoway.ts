import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-q2-twoway',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Q2: Two-way binding</h2>
    <label>
      Name:
      <input [(ngModel)]="name" />
    </label>
    <label>
      Age:
      <input type="number" [(ngModel)]="age" />
    </label>

    <p>Preview: Hello {{ name }}, age {{ age }}</p>
  `,
  styles: [`
    label { display: block; margin: 8px 0; }
    input { padding: 6px; width: 200px; }
  `]
})
export class Q2TwowayComponent {
  name = 'Madhav';
  age: number | null = 20;
}
