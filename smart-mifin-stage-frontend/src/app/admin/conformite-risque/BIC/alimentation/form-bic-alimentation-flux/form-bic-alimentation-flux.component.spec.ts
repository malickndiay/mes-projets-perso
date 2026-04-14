import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormBicAlimentationFluxComponent } from './form-bic-alimentation-flux.component';

describe('FormBicAlimentationFluxComponent', () => {
  let component: FormBicAlimentationFluxComponent;
  let fixture: ComponentFixture<FormBicAlimentationFluxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormBicAlimentationFluxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormBicAlimentationFluxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
