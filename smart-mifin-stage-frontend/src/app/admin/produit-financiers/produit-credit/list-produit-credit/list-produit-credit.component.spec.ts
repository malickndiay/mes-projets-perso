import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListProduitCreditComponent } from './list-produit-credit.component';

describe('ListProduitCreditComponent', () => {
  let component: ListProduitCreditComponent;
  let fixture: ComponentFixture<ListProduitCreditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListProduitCreditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListProduitCreditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
