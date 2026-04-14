import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormGarantiesPretComponent } from './form-garanties-pret.component';

describe('FormGarantiesPretComponent', () => {
  let component: FormGarantiesPretComponent;
  let fixture: ComponentFixture<FormGarantiesPretComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormGarantiesPretComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormGarantiesPretComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
