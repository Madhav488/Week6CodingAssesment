import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-q8-child',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>Child Component</h3>
    <label>
      Name from Parent:
      <input type="text" [value]="name" readonly />
    </label>
  `,
  styles: [`
    label { display:block; margin:8px 0; }
    input[readonly] { background:#f8f8f8; }
  `]
})
export class Q8ChildComponent {
  @Input() name = '';
}
