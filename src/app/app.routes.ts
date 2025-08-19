import { Routes } from '@angular/router';
import { Q1BasicComponent } from './q1-basic/q1-basic';
import { Q2TwowayComponent } from './q2-twoway/q2-twoway';
import { Q3AgeCheckComponent } from './q3-age-check/q3-age-check';
import { Q4EmployeesFormatComponent } from './q4-employees-format/q4-employees-format';
import { Q5EmpListComponent } from './q5-emp-list/q5-emp-list';
import { Q6EmpAddComponent } from './q6-emp-add/q6-emp-add';
import { Q7EmptyTemplateComponent } from './q7-empty-template/q7-empty-template';
import { Q8ParentComponent } from './q8-parent/q8-parent';

export const routes: Routes = [
  { path: '', redirectTo: 'q1', pathMatch: 'full' },
  { path: 'q1', component: Q1BasicComponent },
  { path: 'q2', component: Q2TwowayComponent },
  { path: 'q3', component: Q3AgeCheckComponent },
  { path: 'q4', component: Q4EmployeesFormatComponent },
  { path: 'q5', component: Q5EmpListComponent },
  { path: 'q6', component: Q6EmpAddComponent },
  { path: 'q7', component: Q7EmptyTemplateComponent },
  { path: 'q8', component: Q8ParentComponent },
  // Q9 & Q10 will live under /public (vanilla HTML+JS with fetch)
];
