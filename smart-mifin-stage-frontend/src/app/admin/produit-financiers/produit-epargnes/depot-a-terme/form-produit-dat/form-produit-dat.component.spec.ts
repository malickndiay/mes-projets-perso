import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormProduitDatComponent } from './form-produit-dat.component';

describe('FormProduitDatComponent', () => {
  let component: FormProduitDatComponent;
  let fixture: ComponentFixture<FormProduitDatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormProduitDatComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormProduitDatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
