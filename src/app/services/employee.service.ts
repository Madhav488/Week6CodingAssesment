import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Employee = {
  code: string; name: string; gender: 'Male'|'Female';
  annualSalary: number; dateOfBirth: Date;
};

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly _employees$ = new BehaviorSubject<Employee[]>([
    { code: 'emp101', name: 'karthik', gender: 'Male', annualSalary: 5500, dateOfBirth: new Date(1988,5,25) },
    { code: 'emp102', name: 'sachin', gender: 'Male', annualSalary: 5700.95, dateOfBirth: new Date(1982,5,9) },
    { code: 'emp103', name: 'rahul', gender: 'Male', annualSalary: 5900, dateOfBirth: new Date(1979,7,12) },
    { code: 'emp104', name: 'mary', gender: 'Female', annualSalary: 6500.826, dateOfBirth: new Date(1980,9,14) },
  ]);

  getEmployees(): Observable<Employee[]> {
    return this._employees$.asObservable();
  }

  addEmployee(emp: Employee): void {
    const current = this._employees$.value;
    this._employees$.next([...current, emp]);
  }

  clear(): void {
    this._employees$.next([]);
  }
}
