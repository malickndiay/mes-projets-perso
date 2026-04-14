import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPlanComptableComponent } from './form-plan-comptable.component';

describe('FormPlanComptableComponent', () => {
  let component: FormPlanComptableComponent;
  let fixture: ComponentFixture<FormPlanComptableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormPlanComptableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormPlanComptableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
