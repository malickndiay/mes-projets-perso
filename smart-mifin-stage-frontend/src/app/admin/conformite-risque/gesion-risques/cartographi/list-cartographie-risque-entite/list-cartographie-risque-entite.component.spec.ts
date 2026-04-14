import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCartographieRisqueEntiteComponent } from './list-cartographie-risque-entite.component';

describe('ListCartographieRisqueEntiteComponent', () => {
  let component: ListCartographieRisqueEntiteComponent;
  let fixture: ComponentFixture<ListCartographieRisqueEntiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListCartographieRisqueEntiteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListCartographieRisqueEntiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
