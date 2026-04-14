import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDecisionLbcftComponent } from './form-decision-lbcft.component';

describe('FormDecisionLbcftComponent', () => {
  let component: FormDecisionLbcftComponent;
  let fixture: ComponentFixture<FormDecisionLbcftComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDecisionLbcftComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormDecisionLbcftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
