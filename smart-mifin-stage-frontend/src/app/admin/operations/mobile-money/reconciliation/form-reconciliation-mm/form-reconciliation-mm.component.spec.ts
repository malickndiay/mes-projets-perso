import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormReconciliationMmComponent } from './form-reconciliation-mm.component';

describe('FormReconciliationMmComponent', () => {
  let component: FormReconciliationMmComponent;
  let fixture: ComponentFixture<FormReconciliationMmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormReconciliationMmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormReconciliationMmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
