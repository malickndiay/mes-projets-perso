import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEcritureComptableComponent } from './list-ecriture-comptable.component';

describe('ListEcritureComptableComponent', () => {
  let component: ListEcritureComptableComponent;
  let fixture: ComponentFixture<ListEcritureComptableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListEcritureComptableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListEcritureComptableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
