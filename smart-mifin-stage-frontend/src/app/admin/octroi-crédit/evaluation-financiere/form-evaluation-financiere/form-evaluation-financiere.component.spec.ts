import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormEvaluationFinanciereComponent } from './form-evaluation-financiere.component';

describe('FormEvaluationFinanciereComponent', () => {
  let component: FormEvaluationFinanciereComponent;
  let fixture: ComponentFixture<FormEvaluationFinanciereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormEvaluationFinanciereComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormEvaluationFinanciereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
