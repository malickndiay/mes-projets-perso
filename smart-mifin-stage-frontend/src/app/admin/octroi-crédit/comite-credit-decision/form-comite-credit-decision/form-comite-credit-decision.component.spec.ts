import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormComiteCreditDecisionComponent } from './form-comite-credit-decision.component';

describe('FormComiteCreditDecisionComponent', () => {
  let component: FormComiteCreditDecisionComponent;
  let fixture: ComponentFixture<FormComiteCreditDecisionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormComiteCreditDecisionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormComiteCreditDecisionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
