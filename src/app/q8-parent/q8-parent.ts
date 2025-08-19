import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Q8ChildComponent } from '../q8-child/q8-child';

@Component({
  selector: 'app-q8-parent',
  standalone: true,
  imports: [CommonModule, FormsModule, Q8ChildComponent],
  templateUrl: './q8-parent.html',
  styleUrls: ['./q8-parent.css'],
})
export class Q8ParentComponent {
  parentName = 'Madhav';
}
