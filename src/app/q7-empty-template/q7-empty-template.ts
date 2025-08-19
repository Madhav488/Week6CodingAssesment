import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-q7-empty-template',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './q7-empty-template.html',
  styleUrls: ['./q7-empty-template.css'],
})
export class Q7EmptyTemplateComponent {
  employees: any[] = []; 
}
