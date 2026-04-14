import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormTourneePlanificationComponent } from './form-tournee-planification.component';

describe('FormTourneePlanificationComponent', () => {
  let component: FormTourneePlanificationComponent;
  let fixture: ComponentFixture<FormTourneePlanificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormTourneePlanificationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormTourneePlanificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
