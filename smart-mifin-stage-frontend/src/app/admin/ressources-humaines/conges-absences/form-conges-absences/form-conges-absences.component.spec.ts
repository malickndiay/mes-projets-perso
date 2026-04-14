import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCongesAbsencesComponent } from './form-conges-absences.component';

describe('FormCongesAbsencesComponent', () => {
  let component: FormCongesAbsencesComponent;
  let fixture: ComponentFixture<FormCongesAbsencesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormCongesAbsencesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormCongesAbsencesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
