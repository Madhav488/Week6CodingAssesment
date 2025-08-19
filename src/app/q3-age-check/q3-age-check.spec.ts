import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Q3AgeCheck } from './q3-age-check';

describe('Q3AgeCheck', () => {
  let component: Q3AgeCheck;
  let fixture: ComponentFixture<Q3AgeCheck>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Q3AgeCheck]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Q3AgeCheck);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
