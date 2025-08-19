import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Q5EmpList } from './q5-emp-list';

describe('Q5EmpList', () => {
  let component: Q5EmpList;
  let fixture: ComponentFixture<Q5EmpList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Q5EmpList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Q5EmpList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
