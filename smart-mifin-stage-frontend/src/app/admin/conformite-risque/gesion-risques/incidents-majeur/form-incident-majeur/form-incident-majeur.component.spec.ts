import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormIncidentMajeurComponent } from './form-incident-majeur.component';

describe('FormIncidentMajeurComponent', () => {
  let component: FormIncidentMajeurComponent;
  let fixture: ComponentFixture<FormIncidentMajeurComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormIncidentMajeurComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormIncidentMajeurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
