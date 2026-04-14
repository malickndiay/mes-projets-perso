import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPolitiqueOrganisationnelleComponent } from './form-politique-organisationnelle.component';

describe('FormPolitiqueOrganisationnelleComponent', () => {
  let component: FormPolitiqueOrganisationnelleComponent;
  let fixture: ComponentFixture<FormPolitiqueOrganisationnelleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormPolitiqueOrganisationnelleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormPolitiqueOrganisationnelleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
