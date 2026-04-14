import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSanctionsFiltrageComponent } from './form-sanctions-filtrage.component';

describe('FormSanctionsFiltrageComponent', () => {
  let component: FormSanctionsFiltrageComponent;
  let fixture: ComponentFixture<FormSanctionsFiltrageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSanctionsFiltrageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSanctionsFiltrageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
