import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSchemasEcrituresAutoComponent } from './form-schemas-ecritures-auto.component';

describe('FormSchemasEcrituresAutoComponent', () => {
  let component: FormSchemasEcrituresAutoComponent;
  let fixture: ComponentFixture<FormSchemasEcrituresAutoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSchemasEcrituresAutoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSchemasEcrituresAutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
