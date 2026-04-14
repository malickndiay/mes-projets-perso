import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAlerteLbcftComponent } from './form-alerte-lbcft.component';

describe('FormAlerteLbcftComponent', () => {
  let component: FormAlerteLbcftComponent;
  let fixture: ComponentFixture<FormAlerteLbcftComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAlerteLbcftComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAlerteLbcftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
