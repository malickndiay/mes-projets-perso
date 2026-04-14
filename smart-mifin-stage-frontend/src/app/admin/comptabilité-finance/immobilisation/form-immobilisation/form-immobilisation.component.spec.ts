import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormImmobilisationComponent } from './form-immobilisation.component';

describe('FormImmobilisationComponent', () => {
  let component: FormImmobilisationComponent;
  let fixture: ComponentFixture<FormImmobilisationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormImmobilisationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormImmobilisationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
