import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormBicConsentementComponent } from './form-bic-consentement.component';

describe('FormBicConsentementComponent', () => {
  let component: FormBicConsentementComponent;
  let fixture: ComponentFixture<FormBicConsentementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormBicConsentementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormBicConsentementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
