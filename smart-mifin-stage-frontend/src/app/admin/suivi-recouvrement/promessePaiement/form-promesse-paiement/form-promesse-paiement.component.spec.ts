import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPromessePaiementComponent } from './form-promesse-paiement.component';

describe('FormPromessePaiementComponent', () => {
  let component: FormPromessePaiementComponent;
  let fixture: ComponentFixture<FormPromessePaiementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormPromessePaiementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormPromessePaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
