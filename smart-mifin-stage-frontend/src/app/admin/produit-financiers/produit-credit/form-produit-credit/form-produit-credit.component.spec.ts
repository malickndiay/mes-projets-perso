import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormProduitCreditComponent } from './form-produit-credit.component';

describe('FormProduitCreditComponent', () => {
  let component: FormProduitCreditComponent;
  let fixture: ComponentFixture<FormProduitCreditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormProduitCreditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormProduitCreditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
