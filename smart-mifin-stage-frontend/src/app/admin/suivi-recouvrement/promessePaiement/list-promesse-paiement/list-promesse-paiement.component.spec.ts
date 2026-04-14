import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPromessePaiementComponent } from './list-promesse-paiement.component';

describe('ListPromessePaiementComponent', () => {
  let component: ListPromessePaiementComponent;
  let fixture: ComponentFixture<ListPromessePaiementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListPromessePaiementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListPromessePaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
