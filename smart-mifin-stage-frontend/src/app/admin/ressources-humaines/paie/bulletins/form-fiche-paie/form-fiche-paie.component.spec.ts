import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormFichePaieComponent } from './form-fiche-paie.component';

describe('FormFichePaieComponent', () => {
  let component: FormFichePaieComponent;
  let fixture: ComponentFixture<FormFichePaieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormFichePaieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormFichePaieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
