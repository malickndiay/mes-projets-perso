import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListGrilleFraisProduitComponent } from './list-grille-frais-produit.component';

describe('ListGrilleFraisProduitComponent', () => {
  let component: ListGrilleFraisProduitComponent;
  let fixture: ComponentFixture<ListGrilleFraisProduitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListGrilleFraisProduitComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListGrilleFraisProduitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
