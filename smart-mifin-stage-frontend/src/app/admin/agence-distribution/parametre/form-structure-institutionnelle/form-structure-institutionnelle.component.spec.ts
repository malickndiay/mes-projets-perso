import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormStructureInstitutionnelleComponent } from './form-structure-institutionnelle.component';

describe('FormStructureInstitutionnelleComponent', () => {
  let component: FormStructureInstitutionnelleComponent;
  let fixture: ComponentFixture<FormStructureInstitutionnelleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormStructureInstitutionnelleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormStructureInstitutionnelleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
