import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

type Emp = {
  code: string; name: string; gender: 'Male'|'Female';
  annualSalary: number; dateOfBirth: string | Date;
};

@Component({
  selector: 'app-q4-employees-format',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './q4-employees-format.html',
  styleUrls: ['./q4-employees-format.css'],
})
export class Q4EmployeesFormatComponent implements OnInit {
  employees: Emp[] = [
    { code: 'emp101', name: 'karthik', gender: 'Male', annualSalary: 5500, dateOfBirth: '25/6/1988' },
    { code: 'emp102', name: 'sachin', gender: 'Male', annualSalary: 5700.95, dateOfBirth: '9/6/1982' },
    { code: 'emp103', name: 'rahul', gender: 'Male', annualSalary: 5900, dateOfBirth: '12/8/1979' },
    { code: 'emp104', name: 'mary', gender: 'Female', annualSalary: 6500.826, dateOfBirth: '14/10/1980' },
  ];

  ngOnInit(): void {
    
    this.employees = this.employees.map(e => ({
      ...e,
      dateOfBirth: this.parseDMY(String(e.dateOfBirth)),
    }));
  }

  private parseDMY(d: string): Date {
    const [dd, mm, yyyy] = d.split('/').map(Number);
  
    return new Date(yyyy, (mm - 1), dd);
  }
}
