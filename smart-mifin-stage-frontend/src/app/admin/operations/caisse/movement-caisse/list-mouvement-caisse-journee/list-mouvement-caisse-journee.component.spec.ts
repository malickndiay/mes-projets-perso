import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListMouvementCaisseJourneeComponent } from './list-mouvement-caisse-journee.component';

describe('ListMouvementCaisseJourneeComponent', () => {
  let component: ListMouvementCaisseJourneeComponent;
  let fixture: ComponentFixture<ListMouvementCaisseJourneeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListMouvementCaisseJourneeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListMouvementCaisseJourneeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
