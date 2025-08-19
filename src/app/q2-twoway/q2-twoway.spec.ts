import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Q2Twoway } from './q2-twoway';

describe('Q2Twoway', () => {
  let component: Q2Twoway;
  let fixture: ComponentFixture<Q2Twoway>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Q2Twoway]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Q2Twoway);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
