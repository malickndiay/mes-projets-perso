import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormEcritureComptableComponent } from './form-ecriture-comptable.component';

describe('FormEcritureComptableComponent', () => {
  let component: FormEcritureComptableComponent;
  let fixture: ComponentFixture<FormEcritureComptableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormEcritureComptableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormEcritureComptableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
