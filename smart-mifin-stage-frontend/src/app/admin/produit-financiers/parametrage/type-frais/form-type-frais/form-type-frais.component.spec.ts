import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormTypeFraisComponent } from './form-type-frais.component';

describe('FormTypeFraisComponent', () => {
  let component: FormTypeFraisComponent;
  let fixture: ComponentFixture<FormTypeFraisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormTypeFraisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormTypeFraisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
