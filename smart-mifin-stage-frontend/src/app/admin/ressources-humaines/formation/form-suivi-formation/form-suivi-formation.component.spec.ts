import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSuiviFormationComponent } from './form-suivi-formation.component';

describe('FormSuiviFormationComponent', () => {
  let component: FormSuiviFormationComponent;
  let fixture: ComponentFixture<FormSuiviFormationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSuiviFormationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSuiviFormationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
