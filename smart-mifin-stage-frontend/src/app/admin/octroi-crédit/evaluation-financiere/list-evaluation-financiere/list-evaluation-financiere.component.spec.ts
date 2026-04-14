import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEvaluationFinanciereComponent } from './list-evaluation-financiere.component';

describe('ListEvaluationFinanciereComponent', () => {
  let component: ListEvaluationFinanciereComponent;
  let fixture: ComponentFixture<ListEvaluationFinanciereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListEvaluationFinanciereComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListEvaluationFinanciereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
