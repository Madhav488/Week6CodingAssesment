import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Q4EmployeesFormat } from './q4-employees-format';

describe('Q4EmployeesFormat', () => {
  let component: Q4EmployeesFormat;
  let fixture: ComponentFixture<Q4EmployeesFormat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Q4EmployeesFormat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Q4EmployeesFormat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
