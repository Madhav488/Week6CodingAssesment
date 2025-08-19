import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Q8Child } from './q8-child';

describe('Q8Child', () => {
  let component: Q8Child;
  let fixture: ComponentFixture<Q8Child>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Q8Child]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Q8Child);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
