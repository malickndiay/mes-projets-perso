import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListProduitTontineComponent } from './list-produit-tontine.component';

describe('ListProduitTontineComponent', () => {
  let component: ListProduitTontineComponent;
  let fixture: ComponentFixture<ListProduitTontineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListProduitTontineComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListProduitTontineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
