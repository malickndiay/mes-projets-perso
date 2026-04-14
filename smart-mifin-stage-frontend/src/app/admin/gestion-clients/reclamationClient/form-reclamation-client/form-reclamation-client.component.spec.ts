import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormReclamationClientComponent } from './form-reclamation-client.component';

describe('FormReclamationClientComponent', () => {
  let component: FormReclamationClientComponent;
  let fixture: ComponentFixture<FormReclamationClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormReclamationClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormReclamationClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
