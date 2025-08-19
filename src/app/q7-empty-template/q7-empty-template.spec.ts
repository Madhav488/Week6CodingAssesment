import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Q7EmptyTemplate } from './q7-empty-template';

describe('Q7EmptyTemplate', () => {
  let component: Q7EmptyTemplate;
  let fixture: ComponentFixture<Q7EmptyTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Q7EmptyTemplate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Q7EmptyTemplate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
