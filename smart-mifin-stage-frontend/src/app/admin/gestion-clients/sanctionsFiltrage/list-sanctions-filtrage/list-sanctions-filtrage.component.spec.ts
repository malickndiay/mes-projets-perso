import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListSanctionsFiltrageComponent } from './list-sanctions-filtrage.component';

describe('ListSanctionsFiltrageComponent', () => {
  let component: ListSanctionsFiltrageComponent;
  let fixture: ComponentFixture<ListSanctionsFiltrageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListSanctionsFiltrageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListSanctionsFiltrageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
