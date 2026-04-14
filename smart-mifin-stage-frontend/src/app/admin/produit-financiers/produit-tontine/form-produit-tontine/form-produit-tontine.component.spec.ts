import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormProduitTontineComponent } from './form-produit-tontine.component';

describe('FormProduitTontineComponent', () => {
  let component: FormProduitTontineComponent;
  let fixture: ComponentFixture<FormProduitTontineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormProduitTontineComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormProduitTontineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
