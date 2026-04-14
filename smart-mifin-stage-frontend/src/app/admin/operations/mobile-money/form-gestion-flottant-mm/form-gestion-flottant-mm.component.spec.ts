import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormGestionFlottantMmComponent } from './form-gestion-flottant-mm.component';

describe('FormGestionFlottantMmComponent', () => {
  let component: FormGestionFlottantMmComponent;
  let fixture: ComponentFixture<FormGestionFlottantMmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormGestionFlottantMmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormGestionFlottantMmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
