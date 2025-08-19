import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-q3-age-check',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './q3-age-check.html',
  styleUrls: ['./q3-age-check.css'],
})
export class Q3AgeCheckComponent {
  name = 'Madhav';
  age: number | null = 20;

  get message(): string {
    const age = Number(this.age ?? 0);
    if (age < 13) return `Hello ${this.name}, you are child`;
    if (age >= 13 && age <= 19) return `Hello ${this.name}, you are teenager`;
    return `Hello ${this.name}, you are an adult`;
  }
}
