import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-q1-basic',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './q1-basic.html',
  styleUrls: ['./q1-basic.css'],
})
export class Q1BasicComponent {
  name = 'Madhav';
  age = 20;
}
