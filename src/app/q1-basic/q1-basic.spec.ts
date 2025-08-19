import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Q1Basic } from './q1-basic';

describe('Q1Basic', () => {
  let component: Q1Basic;
  let fixture: ComponentFixture<Q1Basic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Q1Basic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Q1Basic);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
