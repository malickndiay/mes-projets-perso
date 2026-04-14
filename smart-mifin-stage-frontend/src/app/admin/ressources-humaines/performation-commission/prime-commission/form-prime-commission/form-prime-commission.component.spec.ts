import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPrimeCommissionComponent } from './form-prime-commission.component';

describe('FormPrimeCommissionComponent', () => {
  let component: FormPrimeCommissionComponent;
  let fixture: ComponentFixture<FormPrimeCommissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormPrimeCommissionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormPrimeCommissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
