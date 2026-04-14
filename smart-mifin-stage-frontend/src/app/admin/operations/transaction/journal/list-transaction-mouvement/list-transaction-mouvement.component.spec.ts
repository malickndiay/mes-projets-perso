import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListTransactionMouvementComponent } from './list-transaction-mouvement.component';

describe('ListTransactionMouvementComponent', () => {
  let component: ListTransactionMouvementComponent;
  let fixture: ComponentFixture<ListTransactionMouvementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListTransactionMouvementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListTransactionMouvementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
