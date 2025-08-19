import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../services/employee.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-q6-emp-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './q6-emp-add.html',
  styleUrls: ['./q6-emp-add.css'],
})
export class Q6EmpAddComponent {
  model = {
    code: '',
    name: '',
    gender: 'Male',
    annualSalary: 0,
    dateOfBirth: '' // yyyy-MM-dd
  };
  saved = false;

  constructor(private empSvc: EmployeeService) {}

  add() {
    if (!this.model.code || !this.model.name || !this.model.dateOfBirth) return;
    const dob = new Date(this.model.dateOfBirth);
    this.empSvc.addEmployee({
      code: this.model.code,
      name: this.model.name,
      gender: this.model.gender as 'Male'|'Female',
      annualSalary: Number(this.model.annualSalary),
      dateOfBirth: dob,
    });
    this.saved = true;
  }
}
