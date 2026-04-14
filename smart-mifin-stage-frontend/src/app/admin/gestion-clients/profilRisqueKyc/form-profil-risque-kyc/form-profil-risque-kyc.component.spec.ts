import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormProfilRisqueKycComponent } from './form-profil-risque-kyc.component';

describe('FormProfilRisqueKycComponent', () => {
  let component: FormProfilRisqueKycComponent;
  let fixture: ComponentFixture<FormProfilRisqueKycComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormProfilRisqueKycComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormProfilRisqueKycComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
