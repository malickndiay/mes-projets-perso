import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormConsentementClientComponent } from './form-consentement-client.component';

describe('FormConsentementClientComponent', () => {
  let component: FormConsentementClientComponent;
  let fixture: ComponentFixture<FormConsentementClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormConsentementClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormConsentementClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
