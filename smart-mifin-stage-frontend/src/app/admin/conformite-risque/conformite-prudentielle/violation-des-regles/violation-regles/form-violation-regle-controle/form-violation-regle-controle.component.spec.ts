import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormViolationRegleControleComponent } from './form-violation-regle-controle.component';

describe('FormViolationRegleControleComponent', () => {
  let component: FormViolationRegleControleComponent;
  let fixture: ComponentFixture<FormViolationRegleControleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormViolationRegleControleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormViolationRegleControleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
