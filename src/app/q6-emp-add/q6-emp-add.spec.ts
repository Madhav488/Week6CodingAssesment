import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Q6EmpAdd } from './q6-emp-add';

describe('Q6EmpAdd', () => {
  let component: Q6EmpAdd;
  let fixture: ComponentFixture<Q6EmpAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Q6EmpAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Q6EmpAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
