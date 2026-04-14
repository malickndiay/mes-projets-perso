import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListVirementOrdreComponent } from './list-virement-ordre.component';

describe('ListVirementOrdreComponent', () => {
  let component: ListVirementOrdreComponent;
  let fixture: ComponentFixture<ListVirementOrdreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListVirementOrdreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListVirementOrdreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
