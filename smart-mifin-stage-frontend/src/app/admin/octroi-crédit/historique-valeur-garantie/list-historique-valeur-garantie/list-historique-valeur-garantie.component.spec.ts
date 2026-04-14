import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListHistoriqueValeurGarantieComponent } from './list-historique-valeur-garantie.component';

describe('ListHistoriqueValeurGarantieComponent', () => {
  let component: ListHistoriqueValeurGarantieComponent;
  let fixture: ComponentFixture<ListHistoriqueValeurGarantieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListHistoriqueValeurGarantieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListHistoriqueValeurGarantieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
