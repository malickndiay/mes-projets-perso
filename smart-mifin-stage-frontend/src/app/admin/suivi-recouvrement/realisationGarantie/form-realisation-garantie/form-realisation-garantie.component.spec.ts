import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormRealisationGarantieComponent } from './form-realisation-garantie.component';

describe('FormRealisationGarantieComponent', () => {
  let component: FormRealisationGarantieComponent;
  let fixture: ComponentFixture<FormRealisationGarantieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormRealisationGarantieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormRealisationGarantieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
