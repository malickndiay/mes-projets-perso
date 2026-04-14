import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListSuiviVisiteTerrainComponent } from './list-suivi-visite-terrain.component';

describe('ListSuiviVisiteTerrainComponent', () => {
  let component: ListSuiviVisiteTerrainComponent;
  let fixture: ComponentFixture<ListSuiviVisiteTerrainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListSuiviVisiteTerrainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListSuiviVisiteTerrainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
