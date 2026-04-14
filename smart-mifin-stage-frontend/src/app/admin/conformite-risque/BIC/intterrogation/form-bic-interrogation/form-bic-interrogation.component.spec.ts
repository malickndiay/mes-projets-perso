import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormBicInterrogationComponent } from './form-bic-interrogation.component';

describe('FormBicInterrogationComponent', () => {
  let component: FormBicInterrogationComponent;
  let fixture: ComponentFixture<FormBicInterrogationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormBicInterrogationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormBicInterrogationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
