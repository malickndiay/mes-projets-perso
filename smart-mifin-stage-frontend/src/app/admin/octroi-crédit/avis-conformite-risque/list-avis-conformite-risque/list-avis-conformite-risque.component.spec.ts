import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAvisConformiteRisqueComponent } from './list-avis-conformite-risque.component';

describe('ListAvisConformiteRisqueComponent', () => {
  let component: ListAvisConformiteRisqueComponent;
  let fixture: ComponentFixture<ListAvisConformiteRisqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListAvisConformiteRisqueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAvisConformiteRisqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
