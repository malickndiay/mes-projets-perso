import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListProduitDatComponent } from './list-produit-dat.component';

describe('ListProduitDatComponent', () => {
  let component: ListProduitDatComponent;
  let fixture: ComponentFixture<ListProduitDatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListProduitDatComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListProduitDatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
