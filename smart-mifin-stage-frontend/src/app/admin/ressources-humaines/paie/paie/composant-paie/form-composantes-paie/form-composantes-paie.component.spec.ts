import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormComposantesPaieComponent } from './form-composantes-paie.component';

describe('FormComposantesPaieComponent', () => {
  let component: FormComposantesPaieComponent;
  let fixture: ComponentFixture<FormComposantesPaieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormComposantesPaieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormComposantesPaieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
