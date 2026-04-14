import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSuiviCreditComponent } from './form-suivi-credit.component';

describe('FormSuiviCreditComponent', () => {
  let component: FormSuiviCreditComponent;
  let fixture: ComponentFixture<FormSuiviCreditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSuiviCreditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSuiviCreditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
