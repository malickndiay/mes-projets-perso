import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListGarantiesPretComponent } from './list-garanties-pret.component';

describe('ListGarantiesPretComponent', () => {
  let component: ListGarantiesPretComponent;
  let fixture: ComponentFixture<ListGarantiesPretComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListGarantiesPretComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListGarantiesPretComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
