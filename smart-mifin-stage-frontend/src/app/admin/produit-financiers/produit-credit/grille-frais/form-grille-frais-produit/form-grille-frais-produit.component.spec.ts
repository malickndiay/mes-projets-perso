import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormGrilleFraisProduitComponent } from './form-grille-frais-produit.component';

describe('FormGrilleFraisProduitComponent', () => {
  let component: FormGrilleFraisProduitComponent;
  let fixture: ComponentFixture<FormGrilleFraisProduitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormGrilleFraisProduitComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormGrilleFraisProduitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
