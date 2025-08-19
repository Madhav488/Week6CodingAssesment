import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Q8Parent } from './q8-parent';

describe('Q8Parent', () => {
  let component: Q8Parent;
  let fixture: ComponentFixture<Q8Parent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Q8Parent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Q8Parent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
