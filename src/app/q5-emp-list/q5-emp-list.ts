import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService, Employee } from '../services/employee.service';

@Component({
  selector: 'app-q5-emp-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './q5-emp-list.html',
  styleUrls: ['./q5-emp-list.css'],
})
export class Q5EmpListComponent {
  employees: Employee[] = [];
  constructor(private empSvc: EmployeeService) {
    this.empSvc.getEmployees().subscribe(list => this.employees = list);
  }
}
